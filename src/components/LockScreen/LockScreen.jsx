import React, { useState, useEffect, useRef } from 'react'
import GlitchText from '../Glitch/GlitchText'
import MobilePortraitStage from '../../wallpapers/MobilePortraitStage'
import { useIsMobile } from '../../hooks/useIsMobile'
import './lockScreen.scss'

const LockScreen = ({ isLocked, onUnlock }) => {
  const isMobile = useIsMobile()
  const [passcode, setPasscode] = useState('')
  const [status, setStatus] = useState('idle') // 'idle' | 'error' | 'unlocking' | 'crt'
  const [timeStr, setTimeStr] = useState('')
  const [dateStr, setDateStr] = useState('')
  const [keyboardInset, setKeyboardInset] = useState(0)
  const inputRef = useRef(null)
  const formRef = useRef(null)
  const screenRef = useRef(null)

  // 24h Mono Clock & Short Date
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const hours = String(now.getHours()).padStart(2, '0')
      const minutes = String(now.getMinutes()).padStart(2, '0')
      const seconds = String(now.getSeconds()).padStart(2, '0')
      setTimeStr(`${hours}:${minutes}:${seconds}`)

      const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
      const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
      const dayName = days[now.getDay()]
      const monthName = months[now.getMonth()]
      const day = String(now.getDate()).padStart(2, '0')
      setDateStr(`${dayName} · ${day} ${monthName} 2026`)
    }

    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  // Auto-focus on desktop only (avoid popping mobile keyboard immediately on lock)
  useEffect(() => {
    if (isLocked) {
      const resetTimer = setTimeout(() => {
        setPasscode('')
        setStatus('idle')
        if (!isMobile && inputRef.current) {
          inputRef.current.focus()
        }
      }, 350)
      return () => clearTimeout(resetTimer)
    }
  }, [isLocked, isMobile])

  // Mobile visualViewport keyboard avoidance
  useEffect(() => {
    if (!isMobile || !isLocked || typeof window === 'undefined' || !window.visualViewport) return

    const vv = window.visualViewport
    const handleViewport = () => {
      const kbHeight = Math.max(0, window.innerHeight - vv.height - vv.offsetTop)
      setKeyboardInset(kbHeight > 80 ? kbHeight : 0)
      if (kbHeight > 80 && formRef.current) {
        formRef.current.scrollIntoView({ block: 'center', behavior: 'smooth' })
      }
    }

    vv.addEventListener('resize', handleViewport)
    vv.addEventListener('scroll', handleViewport)
    return () => {
      vv.removeEventListener('resize', handleViewport)
      vv.removeEventListener('scroll', handleViewport)
    }
  }, [isMobile, isLocked])

  const triggerUnlockSuccess = () => {
    setStatus('unlocking')
    setTimeout(() => {
      setStatus('crt')
      setTimeout(() => {
        onUnlock()
      }, 420)
    }, 700)
  }

  const handleUnlockAttempt = (e) => {
    if (e) e.preventDefault()
    const val = passcode.trim()
    if (val === '2026' || val.toLowerCase() === 'admin' || val.toLowerCase() === 'guest' || val.length === 0) {
      triggerUnlockSuccess()
    } else {
      setStatus('error')
      setTimeout(() => {
        setPasscode('')
        setStatus('idle')
        if (inputRef.current) inputRef.current.focus()
      }, 1400)
    }
  }

  const handleGuestUnlock = () => {
    triggerUnlockSuccess()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleUnlockAttempt()
    }
  }

  const handlePasscodeFocus = () => {
    if (isMobile && formRef.current) {
      setTimeout(() => {
        formRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      }, 220)
    }
  }

  if (!isLocked && status === 'idle') return null

  const heroName = isMobile ? 'RIJVAAN' : 'RIJVAN'

  return (
    <div
      ref={screenRef}
      className={`glitch-lockscreen ${isMobile ? 'is-mobile-lock' : ''} ${status === 'unlocking' ? 'unlock-burst' : ''} ${status === 'crt' ? 'crt-collapse' : ''}`}
      style={isMobile && keyboardInset > 0 ? { paddingBottom: `${keyboardInset + 16}px` } : undefined}
      role="dialog"
      aria-modal="true"
      aria-label="Security Access Terminal"
    >
      {/* Scanline layer & vignette */}
      <div className="lockscreen-scanlines" />
      <div className="lockscreen-vignette" />

      {/* Top Left: Large 24h mono clock and short date */}
      <div className="lockscreen-top-left">
        <div className="lockscreen-mono-clock">{timeStr || '00:00:00'}</div>
        <div className="lockscreen-mono-date">{dateStr}</div>
      </div>

      {/* Mobile: same portrait stage on top inside stack */}
      {isMobile && <MobilePortraitStage paused={!isLocked || status !== 'idle'} />}

      {/* Bottom Left Status bar (desktop) */}
      <div className="lockscreen-bottom-left">
        <div className="status-indicator-wrap">
          <span className="pulse-bar" />
          <span className={`status-label ${status === 'error' ? 'error-text' : ''}`}>
            {status === 'error' ? 'ACCESS DENIED — RETRY' : 'AWAITING INPUT...'}
          </span>
        </div>
        <span className="terminal-sub">TERMINAL ID: AGY-2026 // KERNEL ONLINE</span>
      </div>

      {/* Main Container / Right Column (Desktop) or Stack Column (Mobile) */}
      <div className="lockscreen-content">
        <div className="lockscreen-right-column">
          <div className="tiny-mono-header" aria-hidden="true">
            <span>×</span>
            <span>PORTFOLIO</span>
            <span>V.2026</span>
            <span>....</span>
          </div>

          <h1 className="glitch-name-hero">
            <GlitchText text={heroName}>{heroName}</GlitchText>
          </h1>

          <p className="glitch-subtitle">FULL STACK · MERN</p>

          <div className="glitch-tag-hero">
            <span>BUILD · BREAK · </span>
            <span className="tag-ship">SHIP</span>
          </div>

          {/* Passcode Form */}
          <form ref={formRef} className="lockscreen-form" onSubmit={handleUnlockAttempt}>
            <div className={`passcode-input-row ${status === 'error' ? 'input-error-shake' : ''}`}>
              <input
                ref={inputRef}
                type="password"
                inputMode="numeric"
                maxLength={4}
                autoComplete="off"
                placeholder="ENTER PASSCODE"
                className="lockscreen-passcode-input"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={handlePasscodeFocus}
                disabled={status === 'unlocking' || status === 'crt'}
                aria-label="Enter 4-digit passcode"
              />
              {!isMobile && (
                <button
                  type="submit"
                  className="lockscreen-unlock-btn"
                  disabled={status === 'unlocking' || status === 'crt'}
                >
                  UNLOCK ▸
                </button>
              )}
            </div>

            {isMobile && (
              <button
                type="submit"
                className="mobile-unlock-full-btn"
                disabled={status === 'unlocking' || status === 'crt'}
              >
                UNLOCK
              </button>
            )}

            <div className="passcode-assist-row">
              <span className="passcode-hint">Hint: it&apos;s the year</span>
              <button
                type="button"
                className="guest-unlock-btn"
                onClick={handleGuestUnlock}
              >
                {isMobile ? 'Enter as guest' : '[ ENTER AS GUEST ]'}
              </button>
            </div>

            {status === 'error' && (
              <div className="lockscreen-error-alert" role="alert">
                <span>⚠ ACCESS DENIED — INVALID PASSCODE</span>
              </div>
            )}
          </form>

          {/* Mono Links */}
          <div className="lockscreen-mono-links">
            <a
              href="https://github.com/Rijvan26"
              target="_blank"
              rel="noreferrer"
              className="mono-link"
            >
              GITHUB
            </a>
            <span className="link-divider">/</span>
            <a
              href="https://linkedin.com/in/rijvaan-khan-8884291b7"
              target="_blank"
              rel="noreferrer"
              className="mono-link"
            >
              LINKEDIN
            </a>
            <span className="link-divider">/</span>
            <a
              href="mailto:khanrijvan2610@gmail.com"
              className="mono-link"
            >
              EMAIL
            </a>
            <span className="link-divider">/</span>
            <a
              href="/Rijvaan_Khan_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              download="Rijvan_Khan_Resume.pdf"
              className="mono-link highlight-link"
            >
              RESUME
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LockScreen
