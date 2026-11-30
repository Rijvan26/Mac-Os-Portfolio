import React, { useEffect, useRef, useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import './cursorGlow.scss'

const SUPPRESSED_SELECTOR =
  'nav, .dock, .macwindow-rnd, .window-wrapper, input, textarea, select, [contenteditable="true"], .wallpaper-picker-panel, .spotlight-container, .spotlight-overlay, .mobile-modal-overlay, .tour-card'

const CursorGlow = () => {
  const { themeStyle } = useTheme()
  const [hasActivated, setHasActivated] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isInteractive, setIsInteractive] = useState(false)
  const glowRef = useRef(null)
  const ringRef = useRef(null)

  const posRef = useRef({ targetX: -9999, targetY: -9999, currentX: -9999, currentY: -9999 })
  const isInteractiveRef = useRef(false)
  const hasMovedRef = useRef(false)
  const idleTimerRef = useRef(null)

  useEffect(() => {
    if (themeStyle !== 'glitch') {
      return
    }

    const isTouchDevice =
      typeof window !== 'undefined' &&
      (window.matchMedia('(hover: none)').matches || window.matchMedia('(pointer: coarse)').matches)
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isTouchDevice || reducedMotion) {
      return
    }

    let animationFrameId = null
    const pos = posRef.current

    const clearIdleTimer = () => {
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current)
        idleTimerRef.current = null
      }
    }

    const scheduleIdleFade = () => {
      clearIdleTimer()
      idleTimerRef.current = setTimeout(() => {
        setIsVisible(false)
      }, 2000)
    }

    const hideCursorRing = () => {
      clearIdleTimer()
      setIsVisible(false)
    }

    const handlePointerMove = (e) => {
      if (!e.isTrusted || e.pointerType === 'touch') return

      const target = e.target
      const isOverSuppressed = Boolean(
        target && target.closest && target.closest(SUPPRESSED_SELECTOR)
      )

      if (isOverSuppressed) {
        hideCursorRing()
        return
      }

      if (!hasMovedRef.current) {
        hasMovedRef.current = true
        pos.currentX = e.clientX
        pos.currentY = e.clientY
        setHasActivated(true)
      }

      pos.targetX = e.clientX
      pos.targetY = e.clientY

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      }

      setIsVisible(true)
      scheduleIdleFade()

      const isOverInteractive = Boolean(
        target &&
          target.closest &&
          target.closest('a, button, [role="button"], .navitem-clickable, .theme-btn, .sidebar-item')
      )

      if (isOverInteractive !== isInteractiveRef.current) {
        isInteractiveRef.current = isOverInteractive
        setIsInteractive(isOverInteractive)
      }
    }

    const handlePointerLeave = () => {
      hideCursorRing()
    }

    const handleWindowBlur = () => {
      hideCursorRing()
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)
    window.addEventListener('blur', handleWindowBlur)

    const renderLoop = () => {
      if (hasMovedRef.current && ringRef.current && pos.currentX > -1000 && pos.currentY > -1000) {
        const factor = 0.24
        pos.currentX += (pos.targetX - pos.currentX) * factor
        pos.currentY += (pos.targetY - pos.currentY) * factor

        const size = isInteractiveRef.current ? 42 : 28
        const half = size / 2
        ringRef.current.style.width = `${size}px`
        ringRef.current.style.height = `${size}px`
        ringRef.current.style.transform = `translate3d(${pos.currentX - half}px, ${pos.currentY - half}px, 0)`
      }

      animationFrameId = requestAnimationFrame(renderLoop)
    }

    animationFrameId = requestAnimationFrame(renderLoop)

    return () => {
      clearIdleTimer()
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('blur', handleWindowBlur)
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [themeStyle])

  if (!hasActivated || themeStyle !== 'glitch') return null

  return (
    <div className={`cursor-glow-container ${isVisible ? 'is-visible' : 'is-hidden'}`} aria-hidden="true">
      <div ref={glowRef} className="cursor-radial-glow" />
      <div
        ref={ringRef}
        className={`cursor-lerp-ring ${isInteractive ? 'hovered' : ''}`}
      />
    </div>
  )
}

export default CursorGlow
