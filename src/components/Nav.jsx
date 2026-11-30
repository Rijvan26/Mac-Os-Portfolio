import React, { useState, useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useWallpaper } from '../context/WallpaperContext'
import { useGlitch } from '../context/GlitchContext'
import "./Nav.scss"

const Nav = ({ setWindowState, bringToFront, openApp, windowState, focusedWindow, onOpenSpotlight, onLock }) => {
  const [dateTime, setDateTime] = useState('')
  const [timeString, setTimeString] = useState('')
  const [appleMenuOpen, setAppleMenuOpen] = useState(false)
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const [focusedThemeIndex, setFocusedThemeIndex] = useState(0)
  
  const { setTheme, effectiveTheme } = useTheme()
  const { openPicker } = useWallpaper()
  const { glitchSetting, setGlitchIntensity, reducedMotion } = useGlitch()
  const navRef = useRef(null)
  const themeBtnRef = useRef(null)
  const themeItemRefs = useRef([])

  const THEME_OPTIONS = [
    { id: 'glitch', label: 'Glitch', icon: 'ri-flashlight-line' },
    { id: 'dark', label: 'Dark', icon: 'ri-moon-line' },
    { id: 'light', label: 'Light', icon: 'ri-sun-line' },
  ]

  // 24h Mono Clock Formatter
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date()
      const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
      const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
      
      const dayName = days[now.getDay()]
      const monthName = months[now.getMonth()]
      const date = String(now.getDate()).padStart(2, '0')
      const hours = String(now.getHours()).padStart(2, '0')
      const minutes = String(now.getMinutes()).padStart(2, '0')
      
      setTimeString(`${hours}:${minutes}`)
      setDateTime(`${dayName} ${monthName} ${date} · ${hours}:${minutes}`)
    }

    updateDateTime()
    const interval = setInterval(updateDateTime, 1000)
    
    return () => clearInterval(interval)
  }, [])

  // Close menus when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setAppleMenuOpen(false)
        setThemeMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('touchstart', handleOutsideClick, { passive: true })
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('touchstart', handleOutsideClick)
    }
  }, [])

  // Auto-focus active menuitem when theme menu opens
  useEffect(() => {
    if (themeMenuOpen) {
      const activeIdx = THEME_OPTIONS.findIndex(t => t.id === effectiveTheme)
      const targetIdx = activeIdx >= 0 ? activeIdx : 0
      const timer = setTimeout(() => {
        setFocusedThemeIndex(targetIdx)
        if (themeItemRefs.current[targetIdx]) {
          themeItemRefs.current[targetIdx].focus()
        }
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [themeMenuOpen, effectiveTheme])

  const handleThemeMenuKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      setThemeMenuOpen(false)
      if (themeBtnRef.current) themeBtnRef.current.focus()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const nextIdx = (focusedThemeIndex + 1) % THEME_OPTIONS.length
      setFocusedThemeIndex(nextIdx)
      if (themeItemRefs.current[nextIdx]) themeItemRefs.current[nextIdx].focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const prevIdx = (focusedThemeIndex - 1 + THEME_OPTIONS.length) % THEME_OPTIONS.length
      setFocusedThemeIndex(prevIdx)
      if (themeItemRefs.current[prevIdx]) themeItemRefs.current[prevIdx].focus()
    }
  }

  const handleSelectTheme = (themeId) => {
    setTheme(themeId)
    setThemeMenuOpen(false)
    if (themeBtnRef.current) themeBtnRef.current.focus()
  }

  const handleLockTrigger = () => {
    setAppleMenuOpen(false)
    setThemeMenuOpen(false)
    if (onLock) {
      onLock()
    } else {
      window.dispatchEvent(new CustomEvent('portfolio-lock-screen'))
    }
  }

  const openSettings = () => {
    if (openApp) {
      openApp('settings')
    } else if (setWindowState) {
      setWindowState(prev => ({ ...prev, settings: true, settingsMinimized: false }))
      if (bringToFront) bringToFront('settings')
    }
    setAppleMenuOpen(false)
    setThemeMenuOpen(false)
  }

  const handleOpenWindow = (appId) => {
    if (openApp) {
      openApp(appId)
    } else if (setWindowState) {
      setWindowState(prev => ({
        ...prev,
        [appId]: true,
        [`${appId}Minimized`]: false,
      }))
      if (bringToFront) bringToFront(appId)
    }
    setAppleMenuOpen(false)
    setThemeMenuOpen(false)
  }

  return (
    <nav ref={navRef} className="glitch-menubar">
      <div className="left">
        {/* Apple Menu */}
        <div 
          className={`appleicon navitem-clickable ${appleMenuOpen ? 'active' : ''}`}
          onClick={() => {
            setAppleMenuOpen(!appleMenuOpen)
            setThemeMenuOpen(false)
          }}
          role="button"
          tabIndex={0}
          aria-label="System Menu"
        >
          <img src="/Nav-icons/apple.svg" alt="Apple" />

          {appleMenuOpen && (
            <div className="nav-dropdown apple-dropdown">
              <div className="dropdown-item" onClick={openSettings}>
                <i className="ri-settings-3-line"></i>
                <span>System Settings...</span>
              </div>
              <div 
                className="dropdown-item" 
                onClick={() => {
                  setAppleMenuOpen(false)
                  openPicker()
                }}
              >
                <i className="ri-image-line"></i>
                <span>Change Wallpaper...</span>
              </div>
              <div className="dropdown-divider" />
              <div className="dropdown-item" onClick={() => handleOpenWindow('note')}>
                <i className="ri-mac-line"></i>
                <span>About Me</span>
              </div>
              <div className="dropdown-divider" />
              {onOpenSpotlight && (
                <div
                  className="dropdown-item mobile-only-menu-item"
                  onClick={() => {
                    setAppleMenuOpen(false)
                    onOpenSpotlight()
                  }}
                >
                  <i className="ri-search-line"></i>
                  <span>Search...</span>
                </div>
              )}
              <div 
                className="dropdown-item" 
                onClick={() => {
                  setAppleMenuOpen(false)
                  window.dispatchEvent(new CustomEvent('portfolio-start-tour'))
                }}
              >
                <i className="ri-guide-line"></i>
                <span>Take the tour</span>
              </div>
              <div className="dropdown-divider" />
              <div 
                className="dropdown-item highlight-red" 
                onClick={handleLockTrigger}
              >
                <i className="ri-lock-line"></i>
                <span>Lock Screen (⏻)</span>
              </div>
            </div>
          )}
        </div>

        {/* Brand / Name */}
        <div 
          className="navitem app-name nav-link-btn"
          onClick={() => handleOpenWindow('note')}
          role="button"
          tabIndex={0}
          title="About Rijvan Khan"
        >
          <span className="brand-text">RIJVAN</span>
        </div>

        {/* Menubar links */}
        <button
          type="button"
          className={`navitem nav-link-btn nav-projects-btn ${windowState?.github && !windowState?.githubMinimized && focusedWindow === 'github' ? 'active' : ''}`}
          onClick={() => handleOpenWindow('github')}
          title="Open Projects window"
          aria-label="Open Projects window"
        >
          <span>Projects</span>
        </button>

        <button
          type="button"
          className={`navitem nav-link-btn nav-about-btn ${windowState?.note && !windowState?.noteMinimized && focusedWindow === 'note' ? 'active' : ''}`}
          onClick={() => handleOpenWindow('note')}
          title="Open About Me window"
          aria-label="Open About Me window"
        >
          <span className="nav-label-desktop">About Me</span>
          <span className="nav-label-mobile">About</span>
        </button>

        <button
          type="button"
          className={`navitem nav-link-btn nav-contact-btn ${windowState?.contact && !windowState?.contactMinimized && focusedWindow === 'contact' ? 'active' : ''}`}
          onClick={() => handleOpenWindow('contact')}
          title="Open Contact window"
          aria-label="Open Contact window"
        >
          <span>Contact</span>
        </button>
      </div>

      <div className="right">
        {/* Spotlight Search Trigger */}
        <div 
          className="spotlight-trigger navitem-clickable"
          onClick={onOpenSpotlight}
          role="button"
          tabIndex={0}
          aria-label="Spotlight Search (Ctrl+Space)"
          title="Spotlight Search (Ctrl+Space)"
        >
          <i className="ri-search-line"></i>
        </div>

        {/* Quick Tour Replay Trigger */}
        <button
          type="button"
          className="navitem-clickable nav-tour-btn"
          onClick={() => window.dispatchEvent(new CustomEvent('portfolio-start-tour'))}
          title="Take the tour (?)"
          aria-label="Take the tour"
        >
          <span className="tour-badge-q">?</span>
        </button>

        {/* Theme Switcher: Bolt (Glitch) | Moon (Dark) | Sun (Light) */}
        <div className="theme-switcher-container">
          <button
            ref={themeBtnRef}
            type="button"
            className={`control-center-trigger navitem-clickable theme-switcher-btn ${themeMenuOpen ? 'active' : ''}`}
            data-tour="theme"
            onClick={() => {
              setThemeMenuOpen(!themeMenuOpen)
              setAppleMenuOpen(false)
            }}
            title="Change theme"
            aria-label="Change theme"
            aria-haspopup="menu"
            aria-expanded={themeMenuOpen}
          >
            <i
              className={
                effectiveTheme === 'glitch'
                  ? 'ri-flashlight-line'
                  : effectiveTheme === 'dark'
                  ? 'ri-moon-line'
                  : 'ri-sun-line'
              }
            />
          </button>

          {themeMenuOpen && (
            <div
              className="nav-dropdown theme-dropdown"
              role="menu"
              aria-label="Change theme"
              onKeyDown={handleThemeMenuKeyDown}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="control-section-header">
                <span>Theme</span>
              </div>

              {THEME_OPTIONS.map((opt, idx) => {
                const isActive = effectiveTheme === opt.id
                return (
                  <div
                    key={opt.id}
                    ref={(el) => (themeItemRefs.current[idx] = el)}
                    role="menuitem"
                    tabIndex={0}
                    className={`dropdown-item theme-menu-item ${isActive ? 'active-item' : ''}`}
                    onClick={() => handleSelectTheme(opt.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handleSelectTheme(opt.id)
                      }
                    }}
                  >
                    <i className={opt.icon} />
                    <span className="theme-opt-label">{opt.label}</span>
                    {isActive && <i className="ri-check-line check-mark-icon" aria-hidden="true" />}
                  </div>
                )
              })}

              <div className="dropdown-divider" />

              <div className="control-section-header">
                <span>Glitch intensity</span>
              </div>

              <div className="nav-glitch-intensity-row">
                {[
                  { id: 'off', label: 'Off' },
                  { id: 'low', label: 'Low' },
                  { id: 'full', label: 'Full' }
                ].map((item) => {
                  const isSel = glitchSetting === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`nav-glitch-btn ${isSel ? 'active' : ''}`}
                      onClick={() => setGlitchIntensity(item.id)}
                      disabled={reducedMotion}
                      title={reducedMotion ? 'Disabled by prefers-reduced-motion' : `Set glitch intensity to ${item.label}`}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>

              <div className="dropdown-divider" />

              <div
                className="dropdown-item"
                role="menuitem"
                tabIndex={0}
                onClick={() => {
                  setThemeMenuOpen(false)
                  openPicker()
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setThemeMenuOpen(false)
                    openPicker()
                  }
                }}
              >
                <i className="ri-image-line" />
                <span>Change Wallpaper...</span>
              </div>

              <div
                className="dropdown-item"
                role="menuitem"
                tabIndex={0}
                onClick={() => {
                  setThemeMenuOpen(false)
                  openSettings()
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setThemeMenuOpen(false)
                    openSettings()
                  }
                }}
              >
                <i className="ri-settings-3-line" />
                <span>System Settings...</span>
              </div>
            </div>
          )}
        </div>

        {/* LOCK BUTTON */}
        <button
          type="button"
          className="nav-lock-btn"
          data-tour="lock"
          onClick={handleLockTrigger}
          title="Lock Screen & Close Windows"
          aria-label="Lock Screen"
        >
          <span className="power-symbol">⏻</span>
          <span className="lock-text">LOCK</span>
          <i className="ri-lock-line mobile-lock-icon" aria-hidden="true" />
        </button>

        <div className="wifi-icon" title="Connected">
          <img src="/Nav-icons/wifi.svg" alt="WiFi" />
        </div>

        <div 
          className="date-time navitem-clickable"
          role="button"
          tabIndex={0}
          onClick={() => handleOpenWindow('calender')}
          title="Open Calendar & Time"
          aria-label="Open Calendar & Time"
        >
          <span className="desktop-time">{dateTime}</span>
          <span className="mobile-time">{timeString}</span>
        </div>
      </div>
    </nav>
  )
}

export default Nav
