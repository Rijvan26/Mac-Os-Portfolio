import React, { useEffect, useRef } from 'react'
import './glitchCanvas.scss'

const COLORS = ['#00ff88', '#34d399', '#ff2d55', '#e6fff2', '#6ee7b7']

const GlitchCanvas = ({ opacity = 0.55 }) => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let animationFrameId
    let lastTime = 0
    const frameInterval = 1000 / 18 // ~18fps

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const createBlock = () => {
      // Denser on the right: bias random distribution toward right edge
      const u = Math.random()
      const xBias = Math.pow(u, 0.55) // values closer to 1
      const x = xBias * width
      const y = Math.random() * height
      const w = 2 + Math.random() * 24
      const h = 1 + Math.random() * 3
      const color = COLORS[Math.floor(Math.random() * COLORS.length)]
      const alpha = 0.15 + Math.random() * 0.65

      return { x, y, w, h, color, alpha }
    }

    // Number of blocks scaled by viewport width
    const count = Math.floor(Math.min(220, Math.max(80, width / 7)))
    let blocks = Array.from({ length: count }, createBlock)

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      blocks = Array.from({ length: count }, createBlock)
      if (reducedMotion) {
        drawFrame()
      }
    }

    window.addEventListener('resize', handleResize)

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)

      // Re-randomize ~4% of blocks per frame
      const reRandomizeCount = Math.max(1, Math.floor(blocks.length * 0.04))
      for (let i = 0; i < reRandomizeCount; i++) {
        const idx = Math.floor(Math.random() * blocks.length)
        blocks[idx] = createBlock()
      }

      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i]
        ctx.fillStyle = b.color
        ctx.globalAlpha = b.alpha
        ctx.fillRect(b.x, b.y, b.w, b.h)
      }
      ctx.globalAlpha = 1
    }

    // Single frame for reduced motion
    if (reducedMotion) {
      drawFrame()
      return () => {
        window.removeEventListener('resize', handleResize)
      }
    }

    const renderLoop = (time) => {
      if (!document.hidden && (!lastTime || time - lastTime >= frameInterval)) {
        lastTime = time
        drawFrame()
      }
      animationFrameId = requestAnimationFrame(renderLoop)
    }

    animationFrameId = requestAnimationFrame(renderLoop)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [])

  return (
    <div
      className="glitch-canvas-container"
      style={{ opacity }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="glitch-canvas-element" />
      <div className="scanline-overlay" />
      <div className="dark-vignette" />
      <div className="screen-corner-brackets">
        <span className="corner-bracket tl" />
        <span className="corner-bracket tr" />
        <span className="corner-bracket bl" />
        <span className="corner-bracket br" />
      </div>
    </div>
  )
}

export default GlitchCanvas
