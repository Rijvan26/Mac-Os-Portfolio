import React, { useEffect, useRef } from 'react'
import { useTheme } from '../../context/ThemeContext'
import './cursorGlow.scss'

const TEXT_INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]'
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], .navitem-clickable, .theme-btn, .sidebar-item, .dock .icon'

const THEME_PALETTES = {
  glitch: ['#00FF88', '#34D399', '#6EE7B7', '#FF2D55', '#E6FFF2'],
  dark: ['#38BDF8', '#818CF8', '#60A5FA', '#A5B4FC', '#E0F2FE'],
  light: ['#0284C7', '#4F46E5', '#0EA5E9', '#6366F1', '#38BDF8'],
}

const GLITCH_GLYPHS = ['0', '1', '_', '>', '*', '+']

const CURSOR_ICON_STYLES = {
  glitch: { fill: 'rgba(0, 255, 136, 0.22)', stroke: '#00FF88', detail: '#FF2D55', isSquare: true },
  dark: { fill: 'rgba(56, 189, 248, 0.25)', stroke: '#38BDF8', detail: '#818CF8', isSquare: false },
  light: { fill: 'rgba(2, 132, 199, 0.16)', stroke: '#0284C7', detail: '#4F46E5', isSquare: false },
}

// Fixed base size matching CSS .cursor-lerp-ring (32x32) to avoid per-frame layout writes
const RING_HALF = 16

/**
 * Theme-aware animated mouse pointer icon, delta-time spring reticle, and particle trail.
 * Uses GPU transform-only updates (zero layout thrash) and auto-pauses when idle or hidden.
 */
const CursorGlow = () => {
  const { theme } = useTheme()
  const activeTheme = THEME_PALETTES[theme] ? theme : 'glitch'

  const containerRef = useRef(null)
  const glowRef = useRef(null)
  const ringRef = useRef(null)
  const iconRef = useRef(null)
  const canvasRef = useRef(null)

  const themeRef = useRef(activeTheme)
  useEffect(() => {
    themeRef.current = activeTheme
  }, [activeTheme])

  useEffect(() => {
    const isTouchDevice =
      typeof window !== 'undefined' &&
      (window.matchMedia('(hover: none)').matches || window.matchMedia('(pointer: coarse)').matches)
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isTouchDevice || reducedMotion) return

    const container = containerRef.current
    const glowEl = glowRef.current
    const ringEl = ringRef.current
    const iconEl = iconRef.current
    const canvas = canvasRef.current
    const ctx = canvas ? canvas.getContext('2d', { alpha: true }) : null

    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let vw = window.innerWidth
    let vh = window.innerHeight

    const syncCanvasSize = () => {
      if (!canvas || !ctx) return
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      vw = window.innerWidth
      vh = window.innerHeight
      canvas.width = Math.max(1, Math.round(vw * dpr))
      canvas.height = Math.max(1, Math.round(vh * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    syncCanvasSize()

    const state = {
      targetX: -9999,
      targetY: -9999,
      ringX: -9999,
      ringY: -9999,
      iconX: -9999,
      iconY: -9999,
      lastX: -9999,
      lastY: -9999,
      angle: 0,
      tilt: 0,
      scale: 1,
      visible: false,
      hovered: false,
      clicking: false,
      moving: false,
      hasMoved: false,
      lastSpawnTs: 0,
    }

    const particles = []
    let rAFId = null
    let lastFrameTs = 0
    let idleTimer = null
    let clickTimer = null
    let moveTimer = null

    const spawnParticles = (x, y, vx, vy, count, isBurst = false) => {
      const th = themeRef.current
      const palette = THEME_PALETTES[th] || THEME_PALETTES.glitch
      const cap = 48

      for (let i = 0; i < count; i++) {
        if (particles.length >= cap) particles.shift()
        const angle = isBurst
          ? (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4
          : Math.atan2(-vy, -vx) + (Math.random() - 0.5) * 1.15
        const speed = isBurst ? 1.4 + Math.random() * 2.2 : 0.35 + Math.random() * 1.15
        particles.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed + (th === 'light' ? -0.15 : 0.08),
          life: 1,
          decay: isBurst ? 0.036 + Math.random() * 0.02 : 0.03 + Math.random() * 0.025,
          size: th === 'glitch' ? 2 + Math.random() * 3.5 : 2 + Math.random() * 3,
          color: palette[Math.floor(Math.random() * palette.length)],
          glyph: th === 'glitch' && Math.random() < 0.28
            ? GLITCH_GLYPHS[Math.floor(Math.random() * GLITCH_GLYPHS.length)]
            : null,
          theme: th,
        })
      }
    }

    const setClass = (name, on) => {
      if (container) container.classList.toggle(name, on)
    }

    const startLoop = () => {
      if (rAFId === null && !document.hidden) {
        lastFrameTs = performance.now()
        rAFId = requestAnimationFrame(tick)
      }
    }

    const hideCursor = () => {
      state.visible = false
      state.moving = false
      setClass('is-visible', false)
      setClass('is-moving', false)
    }

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return

      const target = e.target
      if (target?.closest?.(TEXT_INPUT_SELECTOR)) {
        hideCursor()
        return
      }

      const x = e.clientX
      const y = e.clientY

      if (!state.hasMoved) {
        state.hasMoved = true
        state.ringX = x
        state.ringY = y
        state.iconX = x + 14
        state.iconY = y + 16
        state.lastX = x
        state.lastY = y
      }

      const dx = x - state.lastX
      const dy = y - state.lastY
      const dist = Math.hypot(dx, dy)
      state.lastX = x
      state.lastY = y
      state.targetX = x
      state.targetY = y

      if (glowEl) {
        glowEl.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }

      if (dist > 0.5) {
        state.tilt = Math.max(-22, Math.min(22, dx * 0.85))
        state.moving = true
        setClass('is-moving', true)
        clearTimeout(moveTimer)
        moveTimer = setTimeout(() => {
          state.moving = false
          setClass('is-moving', false)
        }, 140)
      }

      const now = performance.now()
      if (dist > 2 && now - state.lastSpawnTs > 22) {
        state.lastSpawnTs = now
        const count = dist > 18 ? 3 : dist > 7 ? 2 : 1
        spawnParticles(x, y, dx, dy, count, false)
      }

      const isInteractive = Boolean(target?.closest?.(INTERACTIVE_SELECTOR))
      if (isInteractive !== state.hovered) {
        state.hovered = isInteractive
        setClass('is-hovered', isInteractive)
      }

      if (!state.visible) {
        state.visible = true
        setClass('is-visible', true)
      }

      clearTimeout(idleTimer)
      idleTimer = setTimeout(hideCursor, 2200)

      startLoop()
    }

    const handlePointerDown = (e) => {
      if (e.pointerType === 'touch') return
      if (e.target?.closest?.(TEXT_INPUT_SELECTOR)) return

      state.clicking = true
      state.scale = 0.78
      setClass('is-clicking', true)
      spawnParticles(e.clientX, e.clientY, 0, 0, 8, true)
      startLoop()

      clearTimeout(clickTimer)
      clickTimer = setTimeout(() => {
        state.clicking = false
        setClass('is-clicking', false)
      }, 180)
    }

    const handleVisibility = () => {
      if (document.hidden && rAFId !== null) {
        cancelAnimationFrame(rAFId)
        rAFId = null
        hideCursor()
      }
    }

    const renderParticles = (dt60) => {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, vw, vh)
      if (particles.length === 0) return

      const drag = Math.pow(0.96, dt60)
      let glyphFontSet = false

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx * dt60
        p.y += p.vy * dt60
        p.vx *= drag
        p.vy *= drag
        p.life -= p.decay * dt60

        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }

        ctx.globalAlpha = Math.max(0, p.life * (p.theme === 'light' ? 0.65 : 0.85))
        ctx.fillStyle = p.color

        if (p.glyph) {
          if (!glyphFontSet) {
            ctx.font = '700 9px "Space Mono", monospace'
            glyphFontSet = true
          }
          ctx.fillText(p.glyph, p.x, p.y)
        } else if (p.theme === 'glitch') {
          const s = p.size * (0.45 + p.life * 0.55)
          ctx.fillRect(p.x - s * 0.5, p.y - s * 0.5, s, s)
        } else {
          const r = p.size * (0.35 + p.life * 0.55)
          ctx.beginPath()
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    }

    const tick = (now) => {
      if (document.hidden) {
        rAFId = null
        return
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTs) / 1000))
      lastFrameTs = now
      const dt60 = dt * 60

      // Frame-rate independent exponential smoothing (identical feel at 60Hz, 120Hz, 144Hz)
      const ringEase = 1 - Math.exp(-16 * dt)
      const iconEase = 1 - Math.exp(-24 * dt)
      const scaleEase = 1 - Math.exp(-18 * dt)
      const tiltDecay = Math.pow(0.88, dt60)

      state.ringX += (state.targetX - state.ringX) * ringEase
      state.ringY += (state.targetY - state.ringY) * ringEase

      const iconTargetX = state.targetX + 14
      const iconTargetY = state.targetY + 16
      state.iconX += (iconTargetX - state.iconX) * iconEase
      state.iconY += (iconTargetY - state.iconY) * iconEase

      state.tilt *= tiltDecay
      const hoverBoost = state.hovered ? 1.32 : 1
      const targetScale = state.clicking ? 0.78 : state.hovered ? 1.12 : state.moving ? 1.06 : 1
      state.scale += (targetScale - state.scale) * scaleEase

      const spinSpeed = state.moving ? (themeRef.current === 'glitch' ? 190 : 108) : 27
      state.angle = (state.angle + spinSpeed * dt) % 360

      if (ringEl && state.hasMoved) {
        const ringScale = state.scale * hoverBoost
        ringEl.style.transform = `translate3d(${(state.ringX - RING_HALF).toFixed(2)}px, ${(state.ringY - RING_HALF).toFixed(2)}px, 0) rotate(${state.angle.toFixed(1)}deg) scale(${ringScale.toFixed(3)})`
      }

      if (iconEl && state.hasMoved) {
        iconEl.style.transform = `translate3d(${state.iconX.toFixed(2)}px, ${state.iconY.toFixed(2)}px, 0) rotate(${state.tilt.toFixed(1)}deg) scale(${state.scale.toFixed(3)})`
      }

      renderParticles(dt60)

      const settled =
        !state.visible &&
        particles.length === 0 &&
        Math.abs(state.targetX - state.ringX) < 0.25 &&
        Math.abs(state.targetY - state.ringY) < 0.25

      if (settled) {
        rAFId = null
        return
      }

      rAFId = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('resize', syncCanvasSize)
    document.addEventListener('visibilitychange', handleVisibility)
    document.addEventListener('pointerleave', hideCursor)
    window.addEventListener('blur', hideCursor)

    return () => {
      clearTimeout(idleTimer)
      clearTimeout(clickTimer)
      clearTimeout(moveTimer)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('resize', syncCanvasSize)
      document.removeEventListener('visibilitychange', handleVisibility)
      document.removeEventListener('pointerleave', hideCursor)
      window.removeEventListener('blur', hideCursor)
      if (rAFId !== null) cancelAnimationFrame(rAFId)
    }
  }, [])

  const iconStyle = CURSOR_ICON_STYLES[activeTheme] || CURSOR_ICON_STYLES.glitch

  return (
    <div
      ref={containerRef}
      className={`cursor-glow-container cursor-theme-${activeTheme}`}
      data-cursor-theme={activeTheme}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="cursor-trail-canvas" />
      <div ref={glowRef} className="cursor-radial-glow" />
      <div ref={ringRef} className="cursor-lerp-ring">
        <span className="cursor-ring-arc" />
      </div>
      <div ref={iconRef} className="cursor-mouse-icon">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
          <path
            d="M4.5 3.5L11.5 20L14 13.5L20.5 11L4.5 3.5Z"
            fill={iconStyle.fill}
            stroke={iconStyle.stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {iconStyle.isSquare ? (
            <rect x="13" y="13" width="3.2" height="3.2" fill={iconStyle.detail} />
          ) : (
            <circle cx="15.5" cy="15.5" r="2.1" fill={iconStyle.detail} />
          )}
        </svg>
      </div>
    </div>
  )
}

export default CursorGlow
