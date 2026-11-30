import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useTheme } from '../../context/ThemeContext'
import './interactiveWallpaper.scss'

/**
 * InteractiveWallpaper
 * A subtle, premium macOS-style 3D WebGL background using standard Three.js.
 * Features:
 * - Fluid organic particle wave field with subtle depth and luminosity
 * - Drifting ambient light orbs providing deep background glow
 * - Non-blocking pointer parallax with smooth damping (lerp)
 * - Dynamic theme adaptation (Dark obsidian vs Light pearlescent)
 * - Complete resource cleanup on unmount (zero memory leaks or zombie loops)
 * - Respects prefers-reduced-motion
 */
const InteractiveWallpaper = ({ paused = false }) => {
  const containerRef = useRef(null)
  const { effectiveTheme } = useTheme()
  const themeRef = useRef(effectiveTheme)
  const pausedRef = useRef(paused)

  // Keep refs synced for animation loop
  useEffect(() => {
    themeRef.current = effectiveTheme
  }, [effectiveTheme])

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let animationFrameId = null
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    // Check WebGL availability & try creating THREE.WebGLRenderer safely
    let renderer = null
    try {
      const probe = document.createElement('canvas')
      const gl = probe.getContext('webgl2') || probe.getContext('webgl') || probe.getContext('experimental-webgl')
      if (gl) {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        })
      }
    } catch {
      renderer = null
    }

    // Graceful 2D Canvas fallback when WebGL is disabled/unavailable (no crash or console errors)
    if (!renderer) {
      const fallbackCanvas = document.createElement('canvas')
      fallbackCanvas.className = 'interactive-webgl-canvas'
      fallbackCanvas.style.pointerEvents = 'none'
      fallbackCanvas.style.width = '100%'
      fallbackCanvas.style.height = '100%'
      let dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      let fw = (fallbackCanvas.width = Math.round(width * dpr))
      let fh = (fallbackCanvas.height = Math.round(height * dpr))
      container.appendChild(fallbackCanvas)
      const fctx = fallbackCanvas.getContext('2d')

      const dots = Array.from({ length: 120 }, () => ({
        x: Math.random() * fw,
        y: Math.random() * fh,
        r: (1.2 + Math.random() * 2.2) * dpr,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.7,
        alpha: 0.25 + Math.random() * 0.55,
      }))

      const handleFallbackResize = () => {
        if (!container) return
        dpr = Math.min(window.devicePixelRatio || 1, 1.5)
        fw = fallbackCanvas.width = Math.round((container.clientWidth || window.innerWidth) * dpr)
        fh = fallbackCanvas.height = Math.round((container.clientHeight || window.innerHeight) * dpr)
      }
      window.addEventListener('resize', handleFallbackResize)

      const drawFallback = (now = 0) => {
        if (!fctx) return
        const darkNow = themeRef.current !== 'light'
        fctx.fillStyle = darkNow ? '#06070f' : '#f1f3f9'
        fctx.fillRect(0, 0, fw, fh)

        // Soft ambient glow orbs
        const g1 = fctx.createRadialGradient(fw * 0.28, fh * 0.35, 0, fw * 0.28, fh * 0.35, fw * 0.42)
        g1.addColorStop(0, darkNow ? 'rgba(14, 165, 233, 0.14)' : 'rgba(147, 197, 253, 0.28)')
        g1.addColorStop(1, 'transparent')
        fctx.fillStyle = g1
        fctx.fillRect(0, 0, fw, fh)

        const g2 = fctx.createRadialGradient(fw * 0.74, fh * 0.68, 0, fw * 0.74, fh * 0.68, fw * 0.45)
        g2.addColorStop(0, darkNow ? 'rgba(124, 58, 237, 0.14)' : 'rgba(196, 181, 253, 0.28)')
        g2.addColorStop(1, 'transparent')
        fctx.fillStyle = g2
        fctx.fillRect(0, 0, fw, fh)

        const t = prefersReducedMotion ? 0 : now * 0.0006
        fctx.fillStyle = darkNow ? '#38bdf8' : '#4f46e5'
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i]
          const yOff = prefersReducedMotion ? 0 : Math.sin(t * d.speed + d.phase) * 16 * dpr
          const xOff = prefersReducedMotion ? 0 : Math.cos(t * 0.5 * d.speed + d.phase) * 8 * dpr
          fctx.globalAlpha = d.alpha
          fctx.beginPath()
          fctx.arc(d.x + xOff, d.y + yOff, d.r, 0, Math.PI * 2)
          fctx.fill()
        }
        fctx.globalAlpha = 1
      }

      drawFallback(0)
      if (!prefersReducedMotion) {
        const loopFallback = (now) => {
          if (!pausedRef.current && !document.hidden) {
            drawFallback(now)
          }
          animationFrameId = requestAnimationFrame(loopFallback)
        }
        animationFrameId = requestAnimationFrame(loopFallback)
      }

      return () => {
        if (animationFrameId) cancelAnimationFrame(animationFrameId)
        window.removeEventListener('resize', handleFallbackResize)
        if (fallbackCanvas.parentNode) fallbackCanvas.parentNode.removeChild(fallbackCanvas)
      }
    }

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene()
    const isDark = themeRef.current === 'dark' || themeRef.current === 'glitch'
    scene.background = new THREE.Color(isDark ? 0x06070f : 0xf1f3f9)

    const camera = new THREE.PerspectiveCamera(55, width / height, 1, 2500)
    camera.position.set(0, 0, 480)

    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.domElement.className = 'interactive-webgl-canvas'
    renderer.domElement.style.pointerEvents = 'none'
    container.appendChild(renderer.domElement)

    // 2. Procedural Soft Particle Glow Texture (Anti-aliased Gaussian disc)
    const createParticleTexture = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 64
      canvas.height = 64
      const ctx = canvas.getContext('2d')
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
      grad.addColorStop(0.2, 'rgba(240, 245, 255, 0.85)')
      grad.addColorStop(0.55, 'rgba(160, 200, 255, 0.35)')
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 64, 64)
      const texture = new THREE.CanvasTexture(canvas)
      return texture
    }

    // Procedural Large Ambient Orb Texture
    const createOrbTexture = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 128
      canvas.height = 128
      const ctx = canvas.getContext('2d')
      const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.8)')
      grad.addColorStop(0.4, 'rgba(255, 255, 255, 0.3)')
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 128, 128)
      const texture = new THREE.CanvasTexture(canvas)
      return texture
    }

    const particleTexture = createParticleTexture()
    const orbTexture = createOrbTexture()

    // 3. Ambient Drifting Light Orbs
    const orbGroup = new THREE.Group()
    scene.add(orbGroup)

    const orb1Material = new THREE.SpriteMaterial({
      map: orbTexture,
      color: new THREE.Color(isDark ? 0x0ea5e9 : 0x93c5fd),
      transparent: true,
      opacity: isDark ? 0.35 : 0.45,
      blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
    })
    const orb1 = new THREE.Sprite(orb1Material)
    orb1.scale.set(700, 700, 1)
    orb1.position.set(-200, 100, -250)
    orbGroup.add(orb1)

    const orb2Material = new THREE.SpriteMaterial({
      map: orbTexture,
      color: new THREE.Color(isDark ? 0x7c3aed : 0xc4b5fd),
      transparent: true,
      opacity: isDark ? 0.3 : 0.4,
      blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
    })
    const orb2 = new THREE.Sprite(orb2Material)
    orb2.scale.set(800, 800, 1)
    orb2.position.set(220, -120, -280)
    orbGroup.add(orb2)

    // 4. Flowing Particle Field
    const particleCount = 1200
    const particleGeometry = new THREE.BufferGeometry()

    const positions = new Float32Array(particleCount * 3)
    const basePositions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const phases = new Float32Array(particleCount)
    const speeds = new Float32Array(particleCount)

    // Palette generator
    const getColors = (dark) => {
      if (dark) {
        return [
          new THREE.Color(0x38bdf8), // Cyan
          new THREE.Color(0x818cf8), // Indigo
          new THREE.Color(0xa78bfa), // Violet
          new THREE.Color(0xe0f2fe), // Ice white
          new THREE.Color(0x06b6d4), // Teal
        ]
      } else {
        return [
          new THREE.Color(0x475569), // Slate
          new THREE.Color(0x6366f1), // Iris
          new THREE.Color(0x0284c7), // Ocean
          new THREE.Color(0x8b5cf6), // Purple
          new THREE.Color(0x64748b), // Cool grey
        ]
      }
    }

    const currentPalette = getColors(isDark)

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3

      // Spread in a gentle undulating ribbon/field across the viewport
      const x = (Math.random() - 0.5) * 1100
      const y = (Math.random() - 0.5) * 700 + Math.sin(x * 0.005) * 50
      const z = (Math.random() - 0.5) * 500

      positions[i3] = x
      positions[i3 + 1] = y
      positions[i3 + 2] = z

      basePositions[i3] = x
      basePositions[i3 + 1] = y
      basePositions[i3 + 2] = z

      phases[i] = Math.random() * Math.PI * 2
      speeds[i] = 0.6 + Math.random() * 0.8

      // Assign palette color
      const color = currentPalette[Math.floor(Math.random() * currentPalette.length)]
      colors[i3] = color.r
      colors[i3 + 1] = color.g
      colors[i3 + 2] = color.b
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const particleMaterial = new THREE.PointsMaterial({
      size: 6.5,
      map: particleTexture,
      transparent: true,
      opacity: isDark ? 0.82 : 0.6,
      vertexColors: true,
      blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
    })

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particleSystem)

    // 5. Mouse Parallax and Smooth Damping
    const targetMouse = { x: 0, y: 0 }
    const currentMouse = { x: 0, y: 0 }

    const handlePointerMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    // 6. Viewport Resize Handler
    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight

      camera.aspect = w / h
      camera.updateProjectionMatrix()

      renderer.setSize(w, h)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    }

    window.addEventListener('resize', handleResize)

    // 7. Dynamic Theme Observer (Updates palette & background without tearing down the scene)
    let lastTheme = themeRef.current
    const updateThemeMaterials = (themeNow) => {
      const darkNow = themeNow === 'dark'
      scene.background.set(darkNow ? 0x06070f : 0xf1f3f9)

      orb1Material.color.set(darkNow ? 0x0ea5e9 : 0x93c5fd)
      orb1Material.opacity = darkNow ? 0.35 : 0.45
      orb1Material.blending = darkNow ? THREE.AdditiveBlending : THREE.NormalBlending
      orb1Material.needsUpdate = true

      orb2Material.color.set(darkNow ? 0x7c3aed : 0xc4b5fd)
      orb2Material.opacity = darkNow ? 0.3 : 0.4
      orb2Material.blending = darkNow ? THREE.AdditiveBlending : THREE.NormalBlending
      orb2Material.needsUpdate = true

      particleMaterial.opacity = darkNow ? 0.82 : 0.6
      particleMaterial.blending = darkNow ? THREE.AdditiveBlending : THREE.NormalBlending
      particleMaterial.needsUpdate = true

      const newPalette = getColors(darkNow)
      const colAttr = particleGeometry.attributes.color
      for (let i = 0; i < particleCount; i++) {
        const col = newPalette[Math.floor(Math.random() * newPalette.length)]
        colAttr.setXYZ(i, col.r, col.g, col.b)
      }
      colAttr.needsUpdate = true
    }

    // 8. Animation Loop
    let clock = new THREE.Clock()

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      if (pausedRef.current || document.hidden) return

      // Check if theme changed dynamically
      if (themeRef.current !== lastTheme) {
        lastTheme = themeRef.current
        updateThemeMaterials(lastTheme)
      }

      const elapsedTime = clock.getElapsedTime()
      const time = prefersReducedMotion ? 0 : elapsedTime * 0.45

      // Smooth mouse lerp
      if (!prefersReducedMotion) {
        currentMouse.x += (targetMouse.x - currentMouse.x) * 0.035
        currentMouse.y += (targetMouse.y - currentMouse.y) * 0.035

        camera.position.x = currentMouse.x * 45
        camera.position.y = currentMouse.y * 30
        camera.lookAt(0, 0, 0)
      }

      // Drift Ambient Orbs
      if (!prefersReducedMotion) {
        orb1.position.x = -180 + Math.sin(time * 0.3) * 110 + currentMouse.x * 25
        orb1.position.y = 90 + Math.cos(time * 0.25) * 80 + currentMouse.y * 20

        orb2.position.x = 200 + Math.cos(time * 0.28 + 1.2) * 120 + currentMouse.x * 20
        orb2.position.y = -100 + Math.sin(time * 0.22) * 75 + currentMouse.y * 25
      }

      // Animate flowing particle waves
      if (!prefersReducedMotion) {
        const posAttr = particleGeometry.attributes.position
        const posArray = posAttr.array

        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3
          const bx = basePositions[i3]
          const by = basePositions[i3 + 1]
          const bz = basePositions[i3 + 2]
          const phase = phases[i]
          const spd = speeds[i]

          // Gentle double-frequency sine wave + subtle mouse ripple
          const waveY = Math.sin(time * spd + bx * 0.005 + phase) * 28 + Math.cos(time * 0.3 + bz * 0.006) * 16
          const waveX = Math.cos(time * 0.25 + by * 0.004 + phase) * 12

          posArray[i3] = bx + waveX
          posArray[i3 + 1] = by + waveY
          posArray[i3 + 2] = bz
        }
        posAttr.needsUpdate = true
      }

      renderer.render(scene, camera)
    }

    animate()

    // 9. Thorough Cleanup (invoked when switching to static wallpaper or unmounting)
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }

      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('resize', handleResize)

      // Dispose geometries, materials & textures
      particleGeometry.dispose()
      particleMaterial.dispose()
      particleTexture.dispose()

      orb1Material.dispose()
      orb2Material.dispose()
      orbTexture.dispose()

      renderer.dispose()

      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement)
      }

      // Clear scene references
      scene.clear()
    }
  }, []) // Empty dependency array ensures mount/unmount lifecycle matches wallpaper selection

  return (
    <div 
      ref={containerRef} 
      className="interactive-wallpaper-container" 
      aria-hidden="true" 
    />
  )
}

export default InteractiveWallpaper
