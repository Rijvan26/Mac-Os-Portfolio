import React, { useState, useEffect } from 'react'
import './bootScreen.scss'

const PortfolioBootScreen = ({ onBootComplete }) => {
  const [progress, setProgress] = useState(0)
  const [isFading, setIsFading] = useState(false)

  useEffect(() => {
    let isCancelled = false
    let current = 0

    // Advance progress in randomized steps over ~1.5s
    const interval = setInterval(() => {
      if (isCancelled) return
      // Random increment between 4 and 16
      const inc = Math.floor(Math.random() * 12) + 5
      current = Math.min(100, current + inc)
      setProgress(current)

      if (current >= 100) {
        clearInterval(interval)
        setTimeout(() => {
          if (!isCancelled) {
            setIsFading(true)
            setTimeout(() => {
              if (!isCancelled) {
                onBootComplete()
              }
            }, 400)
          }
        }, 180)
      }
    }, 85)

    return () => {
      isCancelled = true
      clearInterval(interval)
    }
  }, [onBootComplete])

  const logs = [
    { threshold: 24, text: '> auth ... ok' },
    { threshold: 48, text: '> mount /projects ... ok' },
    { threshold: 72, text: '> load resume.pdf ... ok' },
    { threshold: 96, text: '> render desktop ... ok' },
  ]

  return (
    <div
      className={`glitch-boot-screen ${isFading ? 'is-fading' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Booting System"
    >
      {/* Subtle Scanlines */}
      <div className="boot-scanlines" />

      {/* Center Boot Terminal Brand */}
      <div className="boot-center-content">
        <div className="boot-logo-glitch">
          <span className="bracket">[</span>
          <span className="logo-text">AGY-OS</span>
          <span className="bracket">]</span>
        </div>
        <div className="boot-loading-text">
          LOADING... {String(progress).padStart(2, '0')}%
        </div>
        <div className="boot-progress-track">
          <div
            className="boot-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Bottom-left cyan mono log */}
      <div className="boot-bottom-left-log">
        <div className="system-tag">SYSTEM INITIALIZATION // V.2026</div>
        {logs.map((log, idx) => (
          <div
            key={idx}
            className={`log-line ${progress >= log.threshold ? 'visible' : 'hidden'}`}
          >
            {log.text}
          </div>
        ))}
      </div>
    </div>
  )
}

export default PortfolioBootScreen
