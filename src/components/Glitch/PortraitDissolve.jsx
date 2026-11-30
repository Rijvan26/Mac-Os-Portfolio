import React, { useEffect, useRef } from 'react'
import './portraitDissolve.scss'

const PortraitDissolve = ({ src = '/profile.jpg', opacity = 0.5, className = '', style = {} }) => {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let animationFrameId
    let lastTime = 0
    const frameInterval = 1000 / 18 // ~18fps

    const img = new Image()
    img.src = src
    img.crossOrigin = 'anonymous'

    let cells = []
    let dissolveStartX = 0
    let dissolveEndX = 0
    let dx = 0
    let dy = 0
    let dw = 0
    let dh = 0
    let cols = 0
    let rows = 0
    const cw = 12
    const ch = 6

    const initGrid = () => {
      const w = (canvas.width = container.clientWidth || 360)
      const h = (canvas.height = container.clientHeight || 640)

      if (!img.naturalWidth || !img.naturalHeight) return

      // Anchor portrait cleanly to the bottom right
      const imgAspect = img.naturalWidth / img.naturalHeight
      dh = h
      dw = h * imgAspect
      dx = Math.max(0, w - dw)
      dy = h - dh

      dissolveStartX = dx + dw * 0.42
      dissolveEndX = dx + dw
      const dissolveWidth = Math.max(1, dissolveEndX - dissolveStartX)

      cols = Math.ceil(dissolveWidth / cw)
      rows = Math.ceil(dh / ch)

      cells = []
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = c / cols
          const rand = Math.random()
          const isGlitch = Math.random() < 0.035
          const glitchColor = Math.random() < 0.5
            ? 'rgba(39, 225, 255, 0.75)'
            : 'rgba(255, 45, 85, 0.75)'
          const phase = Math.random() * Math.PI * 2

          cells.push({
            c,
            r,
            p,
            rVal: rand,
            isGlitch,
            glitchColor,
            phase,
          })
        }
      }
    }

    const drawFrame = (timestamp = 0) => {
      const w = canvas.width
      const h = canvas.height
      if (!w || !h || !img.naturalWidth) return

      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1

      // 1. Draw left 42% intact
      const intactSrcW = img.naturalWidth * 0.42
      const intactDestW = dw * 0.42
      ctx.drawImage(img, 0, 0, intactSrcW, img.naturalHeight, dx, dy, intactDestW, dh)

      // 2. Re-randomize ~1.2% of cells per frame
      if (!reducedMotion) {
        const reRandCount = Math.max(1, Math.floor(cells.length * 0.012))
        for (let i = 0; i < reRandCount; i++) {
          const idx = Math.floor(Math.random() * cells.length)
          cells[idx].rVal = Math.random()
        }
      }

      const t = timestamp * 0.003
      const dissolveSrcStartX = img.naturalWidth * 0.42
      const dissolveSrcW = img.naturalWidth * 0.58

      // 3. Draw dissolved cells
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i]
        const threshold = Math.pow(cell.p, 0.75) * 0.95

        if (cell.rVal > threshold) {
          const drift = Math.pow(cell.p, 2) * 50 * (0.3 + cell.rVal) + (reducedMotion ? 0 : Math.sin(t + cell.phase) * 3)
          const alpha = Math.max(0, 1 - cell.p * 0.55)
          const destX = dissolveStartX + cell.c * cw + drift
          const destY = dy + cell.r * ch

          const srcX = dissolveSrcStartX + (cell.c / cols) * dissolveSrcW
          const srcY = (cell.r / rows) * img.naturalHeight
          const srcW = (cw / (dw * 0.58)) * dissolveSrcW
          const srcH = (ch / dh) * img.naturalHeight

          ctx.globalAlpha = alpha

          if (cell.isGlitch) {
            ctx.fillStyle = cell.glitchColor
            ctx.fillRect(destX, destY, cw, ch)
          } else {
            ctx.drawImage(img, srcX, srcY, srcW, srcH, destX, destY, cw, ch)
          }
        }
      }

      // 4. Color grading after drawing (source-atop)
      ctx.globalCompositeOperation = 'source-atop'
      ctx.globalAlpha = 1

      // 4a. Cool dark tint
      ctx.fillStyle = 'rgba(6, 10, 30, 0.26)'
      ctx.fillRect(0, 0, w, h)

      // 4b. Top-down dark gradient
      const topGrad = ctx.createLinearGradient(0, 0, 0, h)
      topGrad.addColorStop(0, 'rgba(4, 5, 10, 0.82)')
      topGrad.addColorStop(0.35, 'rgba(4, 5, 10, 0.25)')
      topGrad.addColorStop(1, 'transparent')
      ctx.fillStyle = topGrad
      ctx.fillRect(0, 0, w, h)

      // 4c. Elliptical radial vignette
      const cx = dx + dw * 0.38
      const cy = dy + dh * 0.34
      const rGrad = ctx.createRadialGradient(cx, cy, dh * 0.16, cx, cy, dh * 0.7)
      rGrad.addColorStop(0, 'transparent')
      rGrad.addColorStop(0.65, 'rgba(4, 5, 10, 0.38)')
      rGrad.addColorStop(1, 'rgba(4, 5, 10, 0.92)')
      ctx.fillStyle = rGrad
      ctx.fillRect(0, 0, w, h)

      // 5. Fade left and bottom edges with destination-out gradients
      ctx.globalCompositeOperation = 'destination-out'
      ctx.globalAlpha = 1

      // Left edge fade
      const leftFade = ctx.createLinearGradient(0, 0, dx + dw * 0.35, 0)
      leftFade.addColorStop(0, 'rgba(0, 0, 0, 1)')
      leftFade.addColorStop(0.5, 'rgba(0, 0, 0, 0.45)')
      leftFade.addColorStop(1, 'transparent')
      ctx.fillStyle = leftFade
      ctx.fillRect(0, 0, w, h)

      // Bottom edge fade
      const bottomFade = ctx.createLinearGradient(0, h - dh * 0.22, 0, h)
      bottomFade.addColorStop(0, 'transparent')
      bottomFade.addColorStop(1, 'rgba(0, 0, 0, 1)')
      ctx.fillStyle = bottomFade
      ctx.fillRect(0, 0, w, h)

      // Reset composite operation
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
    }

    const handleResize = () => {
      initGrid()
      drawFrame(performance.now())
    }

    img.onload = () => {
      initGrid()
      drawFrame(0)
      if (reducedMotion) return

      const renderLoop = (time) => {
        if (!lastTime || time - lastTime >= frameInterval) {
          lastTime = time
          drawFrame(time)
        }
        animationFrameId = requestAnimationFrame(renderLoop)
      }

      animationFrameId = requestAnimationFrame(renderLoop)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [src])

  return (
    <div
      ref={containerRef}
      className={`portrait-dissolve-container ${className}`.trim()}
      style={{ opacity, ...style }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="portrait-canvas" />
    </div>
  )
}

export default PortraitDissolve
