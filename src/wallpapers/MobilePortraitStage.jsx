import React, { useEffect, useRef, useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useGlitch } from '../context/GlitchContext'
import { CFG } from './GlitchPortrait'
import {
  loadPortraitImage,
  createPortraitImages,
  buildParticles,
  createBurstState,
  drawPortraitFrame,
  clamp,
} from './glitchPortraitEngine'
import './mobilePortraitStage.scss'

const HINT_STORAGE_KEY = 'portfolio.portraitRevealHintSeen'

const MobilePortraitStage = ({ paused = false }) => {
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const isRevealedRef = useRef(false)
  const debugRef = useRef(null)

  const { effectiveTheme } = useTheme()
  const { glitchSetting, reducedMotion } = useGlitch()

  const [isRevealed, setIsRevealed] = useState(false)
  const [hintSeen, setHintSeen] = useState(() => {
    try {
      return localStorage.getItem(HINT_STORAGE_KEY) === '1'
    } catch {
      return false
    }
  })

  const isLight = effectiveTheme === 'light'
  const isDark = effectiveTheme === 'dark'
  const isGlitchTheme = effectiveTheme === 'glitch'

  const isDebug =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('debug') === '1'

  useEffect(() => {
    isRevealedRef.current = isRevealed
  }, [isRevealed])

  const handleStageTap = () => {
    setIsRevealed((prev) => !prev)
    if (!hintSeen) {
      setHintSeen(true)
      try {
        localStorage.setItem(HINT_STORAGE_KEY, '1')
      } catch {
        // ignore storage error
      }
    }
  }

  useEffect(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!stage || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const isCancelledRef = { current: false }
    const isOff = !isLight && (reducedMotion || glitchSetting === 'off')
    const isLowSetting = isDark || glitchSetting === 'low'

    let rafId = null
    let resizeTimer = null
    let loadedImg = null
    let assets = null
    let particles = null
    const burstState = createBurstState()

    let cw = Math.max(1, stage.clientWidth || window.innerWidth)
    let ch = Math.max(1, stage.clientHeight || 260)
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let L = 0
    let T = 0
    let IW = 0
    let IH = 0
    let Dmax = 0
    let clipRect = { x: 0, y: 0, w: cw, h: ch }

    const cellSize = isLowSetting ? CFG.cell.low : 6 // Crisp right-30% pixel glitch + snippets at <3ms/frame
    let A = isOff ? 1 : isRevealedRef.current ? 1 : 0
    let lightScale = isRevealedRef.current ? 1.02 : 1
    let animTimeSec = 0
    let lastFrameTs = performance.now()
    let perfSamples = 0
    let perfSumMs = 0
    let lastAvgMs = 0
    let perfWarned = false
    let fpsFrames = 0
    let fpsTickTs = performance.now()
    let currentFps = 0
    let lastDebugTs = 0

    const getModeParams = () => {
      if (isLight) {
        return {
          enableTears: false,
          enableSparks: false,
          ambientTearChance: 0,
          burstEvery: CFG.burstEvery,
          burstMaxStrips: 0,
        }
      }
      if (isDark) {
        return {
          enableTears: true,
          enableSparks: false,
          ambientTearChance: 0.05,
          burstEvery: [3000, 6000],
          burstMaxStrips: 4,
        }
      }
      if (isLowSetting) {
        return {
          enableTears: true,
          enableSparks: false,
          ambientTearChance: 0.05,
          burstEvery: [CFG.burstEvery[0] * 1.6, CFG.burstEvery[1] * 1.6],
          burstMaxStrips: 4,
        }
      }
      return {
        enableTears: true,
        enableSparks: !perfWarned,
        ambientTearChance: 0.08,
        burstEvery: CFG.burstEvery,
        burstMaxStrips: 9,
      }
    }

    const rebuildStage = () => {
      if (isCancelledRef.current) return
      cw = Math.max(1, stage.clientWidth || window.innerWidth)
      ch = Math.max(1, stage.clientHeight || 260)
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)

      canvas.width = Math.max(1, Math.round(cw * dpr))
      canvas.height = Math.max(1, Math.round(ch * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Fit portrait inside stage rectangle with bust framing and right drift space
      IH = Math.min(ch * 1.4, cw * 1.02)
      IW = IH * 0.6149
      L = Math.max(4, Math.round((cw - IW) * 0.3))
      T = -Math.round(ch * 0.09)
      Dmax = Math.max(24, cw - (L + IW) - 4)

      clipRect = { x: 0, y: 0, w: cw, h: ch }

      if (loadedImg) {
        assets = createPortraitImages({
          img: loadedImg,
          IW,
          IH,
          dpr,
          isLight,
          faceZoneStart: CFG.faceZoneStart,
        })
        if (!isLight && !isOff && assets) {
          const modeParams = getModeParams()
          particles = buildParticles({
            clearPixels: assets.clearPixels,
            w: assets.w,
            h: assets.h,
            L,
            T,
            IW,
            IH,
            dpr,
            cellSize,
            Dmax,
            cfg: CFG,
            allowSnippets: modeParams.enableSparks,
          })
        } else {
          particles = null
        }
      } else {
        assets = null
        particles = null
      }
    }

    const renderStageNow = (nowMs, dtMs) => {
      const workStart = performance.now()
      const dtSec = dtMs / 1000
      const targetA = isOff ? 1 : isRevealedRef.current ? 1 : 0

      if (!isLight && !isOff) {
        animTimeSec += dtSec
        if (A !== targetA) {
          const step = dtMs / CFG.assembleMs
          if (A < targetA) {
            A = Math.min(targetA, A + step)
          } else {
            A = Math.max(targetA, A - step)
          }
        }
      } else if (isLight) {
        const targetLightScale = isRevealedRef.current && !reducedMotion && glitchSetting !== 'off' ? 1.02 : 1
        if (lightScale !== targetLightScale) {
          const diff = targetLightScale - lightScale
          lightScale = Math.abs(diff) < 0.0002 ? targetLightScale : lightScale + diff * Math.min(1, dtSec * 10)
        }
      }

      const modeParams = getModeParams()
      drawPortraitFrame({
        ctx,
        cw,
        ch,
        L,
        T,
        IW,
        IH,
        Dmax,
        clipRect,
        assets,
        particles,
        burstState,
        tSec: animTimeSec,
        nowMs,
        A,
        lightHoverScale: lightScale,
        isLight,
        isOff,
        ...modeParams,
      })

      const workMs = performance.now() - workStart
      if (!isLight && !isOff && !paused && !document.hidden) {
        perfSamples += 1
        perfSumMs += workMs
        if (perfSamples >= 60) {
          lastAvgMs = perfSumMs / 60
          perfSamples = 0
          perfSumMs = 0
          if (lastAvgMs > 14 && !perfWarned) {
            perfWarned = true
            console.warn(
              `[MobilePortraitStage] Avg frame time ${lastAvgMs.toFixed(1)}ms > 14ms; disabling mobile sparks.`
            )
          }
        }
      }

      if (nowMs - lastDebugTs >= 200) {
        lastDebugTs = nowMs
        const pCount = particles ? particles.count : 0
        if (typeof window !== 'undefined') {
          window.__GLITCH_PORTRAIT_DEBUG__ = {
            particles: pCount,
            cellSize,
            fps: currentFps,
            A: Number(A.toFixed(3)),
            avgFrameMs: Number(lastAvgMs.toFixed(2)),
            theme: effectiveTheme,
            setting: glitchSetting,
            mobileStage: { cw, ch, L, T, IW, IH },
          }
        }
        if (isDebug && debugRef.current) {
          debugRef.current.textContent = `P:${pCount} S:${cellSize} FPS:${currentFps} A:${A.toFixed(2)}`
        }
      }
    }

    const startStageLoop = () => {
      if (isCancelledRef.current) return
      rebuildStage()
      lastFrameTs = performance.now()
      renderStageNow(lastFrameTs, 0)

      if (isOff) return

      const frameInterval = 1000 / 24 // 24fps cap on mobile
      const loop = (now) => {
        if (isCancelledRef.current) return
        if (document.hidden || paused) {
          lastFrameTs = now
          rafId = requestAnimationFrame(loop)
          return
        }

        const elapsed = now - lastFrameTs
        if (elapsed >= frameInterval) {
          const dtMs = clamp(elapsed, 0, 250)
          lastFrameTs = now

          const targetLightScale =
            isRevealedRef.current && !reducedMotion && glitchSetting !== 'off' ? 1.02 : 1
          if (!isLight || Math.abs(lightScale - targetLightScale) >= 0.0002) {
            fpsFrames += 1
            if (now - fpsTickTs >= 500) {
              currentFps = Math.round((fpsFrames * 1000) / (now - fpsTickTs))
              fpsFrames = 0
              fpsTickTs = now
            }
            renderStageNow(now, dtMs)
          }
        }
        rafId = requestAnimationFrame(loop)
      }

      rafId = requestAnimationFrame(loop)
    }

    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        if (isCancelledRef.current) return
        rebuildStage()
        renderStageNow(performance.now(), 0)
      }, 150)
    }

    let ro = null
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(handleResize)
      ro.observe(stage)
    }
    window.addEventListener('resize', handleResize)

    loadPortraitImage(
      null,
      (imgResult) => {
        loadedImg = imgResult
        startStageLoop()
      },
      isCancelledRef
    )

    return () => {
      isCancelledRef.current = true
      if (resizeTimer) clearTimeout(resizeTimer)
      if (ro) ro.disconnect()
      window.removeEventListener('resize', handleResize)
      if (rafId) cancelAnimationFrame(rafId)
      assets = null
      particles = null
      loadedImg = null
    }
  }, [paused, reducedMotion, isLight, isDark, isGlitchTheme, effectiveTheme, glitchSetting, isDebug])

  return (
    <div
      ref={stageRef}
      className={`mobile-portrait-stage theme-${effectiveTheme}`}
      onClick={handleStageTap}
      role="button"
      tabIndex={0}
      aria-label="Tap portrait to assemble or scatter"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleStageTap()
        }
      }}
    >
      <canvas ref={canvasRef} className="mobile-stage-canvas" aria-hidden="true" />
      <div className="mobile-stage-bottom-blend" aria-hidden="true" />
      {isGlitchTheme && (
        <span className={`mobile-tap-hint ${hintSeen ? 'is-hidden' : ''}`} aria-hidden="true">
          TAP TO REVEAL
        </span>
      )}
      {isDebug && <div ref={debugRef} className="mobile-stage-debug" aria-hidden="true" />}
    </div>
  )
}

export default MobilePortraitStage
