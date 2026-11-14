import React, { useState, useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'
import "./Nav.scss"

const Nav = ({ setWindowState, bringToFront, openApp, windowState, focusedWindow, onOpenSpotlight }) => {
  const [dateTime, setDateTime] = useState('')
  const [appleMenuOpen, setAppleMenuOpen] = useState(false)
  const [controlCenterOpen, setControlCenterOpen] = useState(false)
  
  const { theme, setTheme, effectiveTheme } = useTheme()
  const navRef = useRef(null)

  // Clock formatter
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date()
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      
      const dayName = days[now.getDay()]
      const monthName = months[now.getMonth()]
      const date = now.getDate()
      let hours = now.getHours()
      const minutes = now.getMinutes()
      const ampm = hours >= 12 ? 'PM' : 'AM'
      
      hours = hours % 12
      hours = hours ? hours : 12
      const minutesStr = minutes < 10 ? '0' + minutes : minutes
      
      const formattedDateTime = `${dayName} ${monthName} ${date}, 2026 ${hours}:${minutesStr} ${ampm}`
      setDateTime(formattedDateTime)
    }

    updateDateTime()
    const interval = setInterval(updateDateTime, 10000)
    
    return () => clearInterval(interval)
  }, [])

  // Close menus when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setAppleMenuOpen(false)
        setControlCenterOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('touchstart', handleOutsideClick, { passive: true })
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('touchstart', handleOutsideClick)
    }
  }, [])

  const openSettings = () => {
    if (openApp) {
      openApp('settings')
    } else if (setWindowState) {
      setWindowState(prev => ({ ...prev, settings: true, settingsMinimized: false }))
      if (bringToFront) bringToFront('settings')
    }
    setAppleMenuOpen(false)
    setControlCenterOpen(false)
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
    setControlCenterOpen(false)
  }

  return (
    <nav ref={navRef}>
      <div className="left">
        {/* Apple Menu */}
        <div 
          className={`appleicon navitem-clickable ${appleMenuOpen ? 'active' : ''}`}
          onClick={() => {
            setAppleMenuOpen(!appleMenuOpen)
            setControlCenterOpen(false)
          }}
          role="button"
          tabIndex={0}
          aria-label="Apple Menu"
        >
          <img src="/Nav-icons/apple.svg" alt="Apple" />

          {appleMenuOpen && (
            <div className="nav-dropdown apple-dropdown">
              <div className="dropdown-item" onClick={openSettings}>
                <i className="ri-settings-3-line"></i>
                <span>System Settings...</span>
              </div>
              <div className="dropdown-divider" />
              <div className="dropdown-item" onClick={() => handleOpenWindow('note')}>
                <i className="ri-mac-line"></i>
                <span>About This Mac</span>
              </div>
              <div className="dropdown-divider" />
              <div 
                className="dropdown-item" 
                onClick={() => {
                  setAppleMenuOpen(false)
                  if (onOpenSpotlight) {
                    window.dispatchEvent(new CustomEvent('portfolio-lock-screen'))
                  }
                }}
              >
                <i className="ri-lock-line"></i>
                <span>Lock Screen</span>
              </div>
            </div>
          )}
        </div>

        {/* Portfolio Brand / App Name */}
        <div 
          className="navitem app-name nav-link-btn"
          onClick={() => handleOpenWindow('note')}
          role="button"
          tabIndex={0}
          title="About Rijvan Khan"
        >
          <span>rijvaan</span>
        </div>

        {/* Workable Nav Links: Projects, About, Contact */}
        <button
          type="button"
          className={`navitem nav-link-btn ${windowState?.github && !windowState?.githubMinimized && focusedWindow === 'github' ? 'active' : ''}`}
          onClick={() => handleOpenWindow('github')}
          title="Open Projects window"
          aria-label="Open Projects window"
        >
          <span>Projects</span>
        </button>

        <button
          type="button"
          className={`navitem nav-link-btn ${windowState?.note && !windowState?.noteMinimized && focusedWindow === 'note' ? 'active' : ''}`}
          onClick={() => handleOpenWindow('note')}
          title="Open About Me window"
          aria-label="Open About Me window"
        >
          <span>About Me</span>
        </button>

        <button
          type="button"
          className={`navitem nav-link-btn ${windowState?.contact && !windowState?.contactMinimized && focusedWindow === 'contact' ? 'active' : ''}`}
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

        {/* Control Center & Quick Theme Switcher */}
        <div 
          className={`control-center-trigger navitem-clickable ${controlCenterOpen ? 'active' : ''}`}
          onClick={() => {
            setControlCenterOpen(!controlCenterOpen)
            setAppleMenuOpen(false)
          }}
          role="button"
          tabIndex={0}
          aria-label="Control Center"
          title="Appearance & Settings"
        >
          <i className={effectiveTheme === 'dark' ? 'ri-moon-line' : 'ri-sun-line'}></i>

          {controlCenterOpen && (
            <div 
              className="nav-dropdown control-center-dropdown"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="control-section-header">
                <span>Appearance</span>
              </div>

              <div className="theme-toggle-group">
                <button
                  type="button"
                  className={`theme-btn ${theme === 'light' ? 'selected' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    setTheme('light')
                  }}
                  title="Light mode"
                >
                  <i className="ri-sun-line"></i>
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  className={`theme-btn ${theme === 'dark' ? 'selected' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    setTheme('dark')
                  }}
                  title="Dark mode"
                >
                  <i className="ri-moon-line"></i>
                  <span>Dark</span>
                </button>
                <button
                  type="button"
                  className={`theme-btn ${theme === 'auto' ? 'selected' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    setTheme('auto')
                  }}
                  title="Auto (System mode)"
                >
                  <i className="ri-contrast-2-line"></i>
                  <span>Auto</span>
                </button>
              </div>

              <div className="dropdown-divider" />

              <div className="dropdown-item" onClick={openSettings}>
                <i className="ri-settings-3-line"></i>
                <span>Open System Settings...</span>
              </div>
            </div>
          )}
        </div>

        <div className="wifi-icon">
          <img src="/Nav-icons/wifi.svg" alt="WiFi" />
        </div>

        <div className="date-time">
          {dateTime}
        </div>
      </div>
    </nav>
  )
}

export default Nav