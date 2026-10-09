import React, { useState, useEffect } from 'react'
import { useWallpaper } from '../../context/WallpaperContext'
import './bootScreen.scss'

const PortfolioBootScreen = ({ onBootComplete }) => {
  const { wallpaper } = useWallpaper()
  const [progress, setProgress] = useState(0)
  const [isFading, setIsFading] = useState(false)

  useEffect(() => {
    let isCancelled = false
    const startTime = Date.now()

    // Smooth progressive ticks
    const p1 = setTimeout(() => {
      if (!isCancelled) setProgress(28)
    }, 120)

    const p2 = setTimeout(() => {
      if (!isCancelled) setProgress(58)
    }, 420)

    const runInitialization = async () => {
      const fontPromise = typeof document !== 'undefined' && document.fonts
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve()

      const wallpaperPromise = new Promise((resolve) => {
        if (!wallpaper?.src || wallpaper.id === 'interactive') {
          resolve()
          return
        }
        const img = new Image()
        img.src = wallpaper.src
        img.onload = () => resolve()
        img.onerror = () => resolve()
      })

      await Promise.all([fontPromise, wallpaperPromise])

      if (isCancelled) return
      setProgress(86)

      // Ensure minimum display duration of ~950ms for authentic Apple boot feel
      const elapsed = Date.now() - startTime
      const remainingTime = Math.max(0, 950 - elapsed)

      setTimeout(() => {
        if (isCancelled) return
        setProgress(100)

        // Hold filled bar momentarily before smooth desktop fade-in
        setTimeout(() => {
          if (isCancelled) return
          setIsFading(true)

          setTimeout(() => {
            if (isCancelled) return
            onBootComplete()
          }, 450)
        }, 180)
      }, remainingTime)
    }

    // Safety timeout in case assets hang (4.5s)
    const safetyTimeout = setTimeout(() => {
      if (!isCancelled) {
        setProgress(100)
        setTimeout(() => {
          if (!isCancelled) {
            setIsFading(true)
            setTimeout(onBootComplete, 450)
          }
        }, 150)
      }
    }, 4500)

    runInitialization()

    return () => {
      isCancelled = true
      clearTimeout(p1)
      clearTimeout(p2)
      clearTimeout(safetyTimeout)
    }
  }, [wallpaper, onBootComplete])

  return (
    <div 
      className={`portfolio-boot-screen ${isFading ? 'is-fading' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Booting macOS"
    >
      <div className="boot-content">
        {/* Apple Icon */}
        <div className="boot-apple-logo" aria-hidden="true">
          <svg viewBox="0 0 384 512" width="62" height="78" fill="white">
            <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
          </svg>
        </div>

        {/* Portfolio Name */}
        <div className="boot-title">Rizwan's Portfolio</div>

        {/* Apple-Style Horizontal Loading Progress Bar */}
        <div className="boot-progress-track" aria-hidden="true">
          <div 
            className="boot-progress-fill" 
            style={{ width: `${progress}%` }} 
          />
        </div>
      </div>
    </div>
  )
}

export default PortfolioBootScreen
