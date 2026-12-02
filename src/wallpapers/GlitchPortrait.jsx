import React, { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useGlitch } from '../context/GlitchContext'
import {
  loadPortraitImage,
  createPortraitImages,
  buildParticles,
  createBurstState,
  drawPortraitFrame,
  clamp,
} from './glitchPortraitEngine'
import './glitchPortrait.scss'

// eslint-disable-next-line react-refresh/only-export-components
export const CFG = {
  cell: { low: 8.0, med: 6.2, high: 5.0 },
  assembleMs: 1150,
  burstEvery: [1000, 2600],
  sparkRatio: 0.28,
  maxSparks: 210,
  lumMin: 26,
  faceZoneStart: 0.0,
}

const UI_EXCLUDE_SELECTOR =
  'nav, .dock, .macwindow-rnd, .window-wrapper, .desktop-hero, .spotlight-container, .spotlight-overlay, .wallpaper-picker-panel, .mobile-apps-drawer, .tour-tooltip-card, .lockscreen-right-column, .mobile-modal-overlay, [data-ui]'

const isOverInteractiveUI = (target) => {
  if (!target || typeof target.closest !== 'function') return false
  return Boolean(target.closest(UI_EXCLUDE_SELECTOR))
}

const getStepDownTier = (tier) => {
  if (tier === 'high') return 'med'
  return 'low'
}

const GlitchPortrait = ({ src, paused = false, reducedMotion = false, intensity = 'medium' }) => {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const tourAnchorRef = useRef(null)
  const hudTextRef = useRef(null)
  const debugRef = useRef(null)

  const { effectiveTheme } = useTheme()
  const { glitchSetting, reducedMotion: ctxReducedMotion } = useGlitch()

  const isLight = effectiveTheme === 'light'
  const isDark = effectiveTheme === 'dark'
  const isGlitchTheme = effectiveTheme === 'glitch'
  const isReduced = Boolean(reducedMotion || ctxReducedMotion)
  const isOffMode = !isLight && (isReduced || glitchSetting === 'off')

  const isDebug =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('debug') === '1'

  useEffect(() => {
    const canvas = canvasRef.current
    const tourAnchor = tourAnchorRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const isCancelledRef = { current: false }
    const isCoarseTouch =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(hover: none) and (pointer: coarse)').matches

    // Determine effective wallpaper mode from theme + glitch setting
    const isOff = !isLight && (isReduced || glitchSetting === 'off')
    const requestedIntensity =
      intensity === 'high' ? 'high' : intensity === 'low' ? 'low' : 'med'

    let rafId = null
    let resizeTimer = null
    let loadedImg = null
    let assets = null
    let particles = null
    const burstState = createBurstState()

    // Layout geometry (CSS px)
    let vw = window.innerWidth
    let vh = window.innerHeight
    let isMobileVp = vw <= 760
    let dpr = Math.min(window.devicePixelRatio || 1, isMobileVp ? 1.5 : 2)
    let L = 0
    let T = 0
    let IW = 0
    let IH = 0
    let Dmax = 0
    let clipRect = { x: 0, y: 0, w: vw, h: vh }
    let fadeStopX = vw

    // Tier & perf tracking
    let activeTier = isMobileVp
      ? 'low'
      : isDark
      ? 'low'
      : glitchSetting === 'low'
      ? getStepDownTier(requestedIntensity)
      : requestedIntensity
    let perfWarned = false
    let perfSamples = 0
    let perfSumMs = 0
    let lastAvgMs = 0
    let lastRebuildAt = 0

    // Interaction & animation state
    let targetA = isOff ? 1 : 0
    let A = isOff ? 1 : 0
    let lightTargetScale = 1
    let lightScale = 1
    let animTimeSec = 0
    let lastFrameTs = performance.now()
    let lastHudAssembled = null
    let fpsFrames = 0
    let fpsTickTs = performance.now()
    let currentFps = 0
    let lastDebugUpdateTs = 0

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
      if (glitchSetting === 'low') {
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
        enableSparks: true,
        ambientTearChance: 0.08,
        burstEvery: CFG.burstEvery,
        burstMaxStrips: 9,
      }
    }

    const syncHudAndDebug = (nowMs) => {
      if (isGlitchTheme && hudTextRef.current) {
        const assembledNow = A >= 0.85 || (targetA >= 0.5 && A > 0.35)
        if (assembledNow !== lastHudAssembled) {
          lastHudAssembled = assembledNow
          hudTextRef.current.textContent = assembledNow
            ? '◉ ASSEMBLED · MOVE AWAY TO SCATTER'
            : isCoarseTouch
            ? '◉ TAP THE PORTRAIT TO ASSEMBLE'
            : '◉ HOVER THE PORTRAIT TO ASSEMBLE'
        }
      }

      if (nowMs - lastDebugUpdateTs >= 180) {
        lastDebugUpdateTs = nowMs
        const pCount = particles ? particles.count : 0
        const cellSz = CFG.cell[activeTier]
        if (typeof window !== 'undefined') {
          window.__GLITCH_PORTRAIT_DEBUG__ = {
            particles: pCount,
            cellSize: cellSz,
            fps: currentFps,
            A: Number(A.toFixed(3)),
            burstActive: Boolean(burstState.active),
            avgFrameMs: Number(lastAvgMs.toFixed(2)),
            theme: effectiveTheme,
            setting: glitchSetting,
            photoRect: { L, T, IW, IH },
          }
        }
        if (isDebug && debugRef.current) {
          debugRef.current.textContent = `PARTICLES: ${pCount} | CELL: ${cellSz}px | FPS: ${currentFps} | A: ${A.toFixed(2)} | ${lastAvgMs.toFixed(1)}ms`
        }
      }
    }

    const rebuildLayout = () => {
      if (isCancelledRef.current) return
      vw = window.innerWidth
      vh = window.innerHeight
      isMobileVp = vw <= 760
      dpr = Math.min(window.devicePixelRatio || 1, isMobileVp ? 1.5 : 2)

      canvas.width = Math.max(1, Math.round(vw * dpr))
      canvas.height = Math.max(1, Math.round(vh * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (!isMobileVp) {
        IH = 0.92 * vh
        IW = IH * 0.6149
        L = 0.05 * vw
        T = vh - IH
        const heroEl =
          document.querySelector('.desktop-hero') ||
          document.querySelector('.lockscreen-content')
        const heroLeft = heroEl
          ? heroEl.getBoundingClientRect().left
          : vw - Math.min(520, vw * 0.46) - vw * 0.06
        fadeStopX = Math.max(L + IW + 48, heroLeft - 24)
        Dmax = Math.min(0.22 * vw, Math.max(60, fadeStopX - (L + IW) + 20))
      } else {
        IH = Math.min(0.5 * vh, 1.15 * vw)
        IW = IH * 0.6149
        L = (vw - IW) * 0.5
        T = 0.07 * vh
        fadeStopX = vw
        Dmax = Math.max(24, vw - (L + IW))
      }

      // Clip tightly around portrait + drift span, stopping before hero text block
      const clipLeft = Math.max(0, L - 52)
      const clipTop = Math.max(0, T - 4)
      const clipRight = isMobileVp
        ? Math.min(vw, L + IW + Dmax * 1.28 + 52)
        : Math.min(fadeStopX, L + IW + Dmax * 1.28 + 52)
      const clipBottom = Math.min(vh, T + IH + 4)
      clipRect = {
        x: clipLeft,
        y: clipTop,
        w: Math.max(1, clipRight - clipLeft),
        h: Math.max(1, clipBottom - clipTop),
      }

      // Sync first-visit tour spotlight target
      if (tourAnchor) {
        tourAnchor.style.left = `${L}px`
        tourAnchor.style.top = `${T}px`
        tourAnchor.style.width = `${IW}px`
        tourAnchor.style.height = `${IH}px`
      }

      // Reset default tier unless auto-downgraded by perf guard on desktop
      if (isMobileVp || isDark) {
        activeTier = 'low'
      } else if (!perfWarned) {
        activeTier =
          glitchSetting === 'low' ? getStepDownTier(requestedIntensity) : requestedIntensity
      }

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
            cellSize: CFG.cell[activeTier],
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

      lastRebuildAt = performance.now()
    }

    const rebuildParticlesOnly = () => {
      if (!assets || isLight || isOff) return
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
        cellSize: CFG.cell[activeTier],
        Dmax,
        cfg: CFG,
        allowSnippets: modeParams.enableSparks,
      })
      lastRebuildAt = performance.now()
    }

    const renderNow = (nowMs, dtMs) => {
      const workStart = performance.now()
      const dtSec = dtMs / 1000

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
        if (lightScale !== lightTargetScale) {
          const diff = lightTargetScale - lightScale
          if (Math.abs(diff) < 0.0002) {
            lightScale = lightTargetScale
          } else {
            lightScale += diff * Math.min(1, dtSec * 10)
          }
        }
      }

      const modeParams = getModeParams()
      drawPortraitFrame({
        ctx,
        cw: vw,
        ch: vh,
        L,
        T,
        IW,
        IH,
        Dmax,
        clipRect,
        fadeStopX,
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

      // 60-frame frame-time guard (>14ms drops 1 tier & warns once, max once per 5s)
      if (!isLight && !isOff && !paused && !document.hidden) {
        perfSamples += 1
        perfSumMs += workMs
        if (perfSamples >= 60) {
          lastAvgMs = perfSumMs / 60
          perfSamples = 0
          perfSumMs = 0

          if (lastAvgMs > 14 && activeTier !== 'low' && nowMs - lastRebuildAt >= 5000) {
            const nextTier = getStepDownTier(activeTier)
            if (nextTier !== activeTier) {
              activeTier = nextTier
              if (!perfWarned) {
                perfWarned = true
                console.warn(
                  `[GlitchPortrait] Avg frame time ${lastAvgMs.toFixed(1)}ms > 14ms; stepping particle cell size to ${CFG.cell[activeTier]}px.`
                )
              }
              rebuildParticlesOnly()
            }
          }
        }
      }

      syncHudAndDebug(nowMs)
    }

    const isInPortraitHitbox = (x, y) =>
      x >= L - 12 && x <= L + IW + 12 && y >= T - 12 && y <= T + IH + 12

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return
      const inside = isInPortraitHitbox(e.clientX, e.clientY)
      const overUI = isOverInteractiveUI(e.target)
      const hovered = inside && !overUI

      if (isLight) {
        lightTargetScale = hovered && !isReduced && glitchSetting !== 'off' ? 1.02 : 1
      } else if (!isOff) {
        targetA = hovered ? 1 : 0
      }
    }

    const handlePointerDown = (e) => {
      if (e.pointerType !== 'touch') return
      if (!isInPortraitHitbox(e.clientX, e.clientY) || isOverInteractiveUI(e.target)) {
        return
      }
      if (isLight) {
        if (!isReduced && glitchSetting !== 'off') {
          lightTargetScale = lightTargetScale > 1.01 ? 1 : 1.02
        }
      } else if (!isOff) {
        targetA = targetA >= 0.5 ? 0 : 1
      }
    }

    const handlePointerLeave = () => {
      targetA = isOff ? 1 : 0
      lightTargetScale = 1
    }

    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        if (isCancelledRef.current) return
        rebuildLayout()
        renderNow(performance.now(), 0)
      }, 150)
    }

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        lastFrameTs = performance.now()
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)
    document.addEventListener('mouseleave', handlePointerLeave)
    window.addEventListener('resize', handleResize)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    const startLoop = () => {
      if (isCancelledRef.current) return
      rebuildLayout()
      lastFrameTs = performance.now()
      renderNow(lastFrameTs, 0)

      if (isOff) return

      const loop = (now) => {
        if (isCancelledRef.current) return
        if (document.hidden || paused) {
          lastFrameTs = now
          rafId = requestAnimationFrame(loop)
          return
        }

        const frameInterval = 1000 / (isMobileVp ? 24 : 60)
        const elapsed = now - lastFrameTs
        if (elapsed >= frameInterval) {
          const dtMs = clamp(elapsed, 0, 250)
          lastFrameTs = now

          // Skip redundant redraws in Light theme when resting static
          if (!isLight || Math.abs(lightScale - lightTargetScale) >= 0.0002) {
            fpsFrames += 1
            if (now - fpsTickTs >= 500) {
              currentFps = Math.round((fpsFrames * 1000) / (now - fpsTickTs))
              fpsFrames = 0
              fpsTickTs = now
            }
            renderNow(now, dtMs)
          }
        }
        rafId = requestAnimationFrame(loop)
      }

      rafId = requestAnimationFrame(loop)
    }

    loadPortraitImage(
      src,
      (imgResult) => {
        loadedImg = imgResult
        startLoop()
      },
      isCancelledRef
    )

    return () => {
      isCancelledRef.current = true
      if (resizeTimer) clearTimeout(resizeTimer)
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('pointerleave', handlePointerLeave)
      document.removeEventListener('mouseleave', handlePointerLeave)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      assets = null
      particles = null
      loadedImg = null
    }
  }, [src, paused, isReduced, isLight, isDark, isGlitchTheme, effectiveTheme, glitchSetting, intensity, isDebug])

  return (
    <div
      ref={containerRef}
      className={`wallpaper-root glitch-portrait-wallpaper theme-${effectiveTheme}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        isolation: 'isolate',
        backgroundColor: 'var(--bg)',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      {/* First-visit tour spotlight target aligned to photo rectangle */}
      <div ref={tourAnchorRef} className="portrait-tour-anchor" data-tour="portrait" />

      {/* Crisp DPR-scaled full-viewport particle-assembly portrait canvas */}
      <canvas ref={canvasRef} className="glitch-portrait-canvas" />

      {/* Interactive assemble hint HUD in Glitch theme only (hidden in Off / reducedMotion) */}
      {isGlitchTheme && !isOffMode && (
        <div className="wallpaper-hud hud-top-left" aria-hidden="true">
          <span ref={hudTextRef}>◉ HOVER THE PORTRAIT TO ASSEMBLE</span>
        </div>
      )}

      {/* Optional ?debug=1 diagnostics readout */}
      {isDebug && <div ref={debugRef} className="glitch-portrait-debug" aria-hidden="true" />}
    </div>
  )
}

export default GlitchPortrait
