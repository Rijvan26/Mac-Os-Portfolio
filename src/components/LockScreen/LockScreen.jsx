import React, { useState, useEffect, useRef } from 'react'
import './lockScreen.scss'

const LockScreen = ({ isLocked, onUnlock, wallpaper }) => {
  const [pin, setPin] = useState('')
  const [isError, setIsError] = useState(false)
  const [isUnlocking, setIsUnlocking] = useState(false)
  const [currentTime, setCurrentTime] = useState('')
  const [currentDate, setCurrentDate] = useState('')
  const inputRef = useRef(null)

  // Real-time Clock with explicit Year 2026
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })
      )
      const weekday = now.toLocaleDateString([], { weekday: 'long' })
      const month = now.toLocaleDateString([], { month: 'long' })
      const day = now.getDate()
      setCurrentDate(`${weekday}, ${month} ${day}, 2026`)
    }

    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  // Auto-focus input when locked
  useEffect(() => {
    if (isLocked) {
      setPin('')
      setIsError(false)
      setIsUnlocking(false)
      const timer = setTimeout(() => {
        if (inputRef.current) inputRef.current.focus()
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [isLocked])

  const handleUnlockAttempt = () => {
    const trimmed = pin.trim()
    // Accept PIN '2026', empty (quick unlock), or 'admin'/'rijvan'
    if (trimmed === '2026' || trimmed.length === 0 || trimmed.toLowerCase() === 'admin' || trimmed.toLowerCase() === 'rijvan') {
      setIsUnlocking(true)
      setTimeout(() => {
        onUnlock()
      }, 350)
    } else {
      // Gentle Apple shake animation on incorrect custom PIN
      setIsError(true)
      setTimeout(() => {
        setIsError(false)
        setPin('')
      }, 450)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleUnlockAttempt()
    }
  }

  const handleKeypadPress = (val) => {
    if (val === 'backspace') {
      setPin(prev => prev.slice(0, -1))
    } else {
      const newPin = pin + val
      setPin(newPin)
      if (newPin === '2026') {
        setIsUnlocking(true)
        setTimeout(onUnlock, 320)
      }
    }
  }

  if (!isLocked && !isUnlocking) return null

  return (
    <div 
      className={`mac-lockscreen ${isUnlocking ? 'unlocking' : ''}`}
      style={{
        backgroundImage: wallpaper?.src && wallpaper.id !== 'interactive' ? `url(${wallpaper.src})` : 'none'
      }}
      role="dialog"
      aria-modal="true"
      aria-label="macOS Lock Screen"
    >
      {/* Translucent Frosted Glass Blur (Clean and Blurry, Not Heavy Dark) */}
      <div className="lockscreen-blur-layer" />

      <div className="lockscreen-inner">
        {/* Prominent Locked Icon */}
        <div className="locked-badge-pill" aria-hidden="true">
          <i className={isUnlocking ? 'ri-lock-unlock-fill' : 'ri-lock-2-fill'} />
          <span>Locked</span>
        </div>

        {/* Clean Clock & 2026 Date (Minimal, Directly on Wallpaper with No Bulky Card) */}
        <div className="lockscreen-time-wrap">
          <h1 className="lock-clock-display">{currentTime}</h1>
          <p className="lock-date-display">{currentDate}</p>
        </div>

        {/* Transparent Blurry Unlock Module */}
        <div className={`lockscreen-auth-box ${isError ? 'shake' : ''}`}>
          <div className="user-avatar-glass" aria-hidden="true">
            <span className="avatar-monogram">RK</span>
          </div>

          <h2 className="user-display-name">Rijvan Khan</h2>
          <span className="user-subtitle">Full Stack Developer</span>

          {/* Password Input Field */}
          <div className="passcode-field-wrap">
            <input
              ref={inputRef}
              type="password"
              className="passcode-input"
              placeholder="Passcode: 2026"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              aria-label="Enter passcode to unlock"
            />
            <button
              type="button"
              className="passcode-submit-arrow"
              onClick={handleUnlockAttempt}
              aria-label="Submit passcode"
            >
              <i className="ri-arrow-right-line" />
            </button>
          </div>

          {/* Mobile Keypad (0-9) */}
          <div className="touch-keypad-grid" aria-label="PIN Keypad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                type="button"
                className="keypad-digit-btn"
                onClick={() => handleKeypadPress(num.toString())}
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              className="keypad-digit-btn keypad-action-btn"
              onClick={handleUnlockAttempt}
            >
              OK
            </button>
            <button
              type="button"
              className="keypad-digit-btn"
              onClick={() => handleKeypadPress('0')}
            >
              0
            </button>
            <button
              type="button"
              className="keypad-digit-btn keypad-backspace-btn"
              onClick={() => handleKeypadPress('backspace')}
              aria-label="Delete"
            >
              <i className="ri-delete-back-2-line" />
            </button>
          </div>

          <button 
            type="button" 
            className="click-to-unlock-btn"
            onClick={() => {
              setIsUnlocking(true)
              setTimeout(onUnlock, 320)
            }}
          >
            <i className="ri-login-circle-line" /> Press Enter or Click to Unlock
          </button>
        </div>
      </div>
    </div>
  )
}

export default LockScreen
