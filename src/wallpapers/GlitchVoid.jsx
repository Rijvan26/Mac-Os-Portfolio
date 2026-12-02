import React, { useEffect, useRef } from 'react'
import './glitchPortrait.scss'

const AMBIENT_COLORS = ['#00ff88', '#34d399', '#ff2d55', '#e6fff2', '#86efac']

const GlitchVoid = ({ paused = false, reducedMotion = false, intensity = 'medium' }) => {
  const canvasRef = useRef(null)

  const intensityConfig = {
    low: { count: 160, speedFactor: 0.6 },
    medium: { count: 280, speedFactor: 1.0 },
    high: { count: 420, speedFactor: 1.5 },
  }[intensity] || { count: 280, speedFactor: 1.0 }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    let lastTime = 0
    const frameInterval = 1000 / 18

    const createBlock = (isInitial = false) => {
      const u = Math.random()
      const x = isInitial ? width * u : -25
      const y = height * (0.05 + 0.9 * Math.random())
      const w = 2 + Math.pow(Math.random(), 2) * 26
      const h = 1 + Math.random() * 3.5
      const color = AMBIENT_COLORS[Math.floor(Math.random() * AMBIENT_COLORS.length)]
      const alpha = 0.15 + Math.random() * 0.7
      const speed = (0.5 + Math.random() * 1.8) * intensityConfig.speedFactor

      return { x, y, w, h, color, alpha, speed }
    }

    let blocks = Array.from({ length: intensityConfig.count }, () => createBlock(true))

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      blocks = Array.from({ length: intensityConfig.count }, () => createBlock(true))
      if (reducedMotion) drawFrame()
    }

    window.addEventListener('resize', handleResize)

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)

      // Ambient drifting particles
      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i]
        if (!reducedMotion) {
          b.x += b.speed
          if (b.x > width + 30) {
            blocks[i] = createBlock(false)
          } else if (Math.random() < 0.02) {
            b.alpha = 0.15 + Math.random() * 0.7
          }
        }

        ctx.globalAlpha = b.alpha
        ctx.fillStyle = b.color
        ctx.fillRect(b.x, b.y, b.w, b.h)
      }

      // Random hacker-green glitch scan slice
      if (!reducedMotion && Math.random() < 0.04) {
        ctx.globalAlpha = 0.25
        ctx.fillStyle = '#00ff88'
        ctx.fillRect(
          Math.random() * width * 0.4,
          Math.random() * height,
          width * (0.2 + Math.random() * 0.5),
          1.5
        )
      }

      ctx.globalAlpha = 1
    }

    if (reducedMotion) {
      drawFrame()
      return () => window.removeEventListener('resize', handleResize)
    }

    const render = (time) => {
      if (paused) {
        animationFrameId = requestAnimationFrame(render)
        return
      }

      if (!lastTime || time - lastTime >= frameInterval) {
        lastTime = time
        drawFrame()
      }
      animationFrameId = requestAnimationFrame(render)
    }

    animationFrameId = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [paused, reducedMotion, intensity])

  return (
    <div
      className="wallpaper-root glitch-void-wallpaper"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        isolation: 'isolate',
        background: '#04050a',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <div className="glitch-portrait-backlight" />
      <canvas ref={canvasRef} className="glitch-portrait-canvas" />
      <div className="glitch-portrait-scanlines" />
    </div>
  )
}

export default GlitchVoid
