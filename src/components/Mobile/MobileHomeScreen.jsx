import React, { useState, useRef, useMemo } from 'react'
import './mobileHomeScreen.scss'

// All Applications in the Android-style App Drawer
const ALL_DRAWER_APPS = [
  {
    id: 'github',
    title: 'Projects',
    category: 'Development',
    className: 'github',
    icon: '/docs-icons/github.svg',
  },
  {
    id: 'note',
    title: 'About Me',
    category: 'Productivity',
    className: 'note',
    icon: '/docs-icons/note.svg',
  },
  {
    id: 'resume',
    title: 'Resume',
    category: 'Documents',
    className: 'pdf',
    icon: '/docs-icons/pdf.svg',
  },
  {
    id: 'browser',
    title: 'Safari',
    category: 'Internet',
    className: 'browser',
    icon: '/docs-icons/browser.svg',
  },
  {
    id: 'cli',
    title: 'Terminal',
    category: 'Development',
    className: 'cli',
    icon: '/docs-icons/cli.svg',
  },
  {
    id: 'snake',
    title: 'Snake Game',
    category: 'Games',
    className: 'snake',
    icon: '/docs-icons/snake.svg?v=2',
  },
  {
    id: 'spotify',
    title: 'Spotify',
    category: 'Media',
    className: 'spotify',
    icon: '/docs-icons/spotify.svg',
  },
  {
    id: 'calender',
    title: 'Calendar',
    category: 'Productivity',
    className: 'calender',
    icon: '/docs-icons/calender.svg',
  },
  {
    id: 'contact',
    title: 'Mail',
    category: 'Communication',
    className: 'mail',
    icon: '/docs-icons/mail.svg',
  },
  {
    id: 'settings',
    title: 'Settings',
    category: 'System',
    className: 'settings',
    icon: null,
    iconClass: 'ri-settings-3-line',
  },
]

const MobileHomeScreen = ({ openApp, windowState }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const touchStartY = useRef(null)

  // Touch swipe detection on screen (Swipe up anywhere on mobile screen opens drawer, swipe down closes it)
  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e) => {
    if (touchStartY.current === null) return
    const touchEndY = e.changedTouches[0].clientY
    const deltaY = touchStartY.current - touchEndY

    // Swipe up (threshold 30px) -> Open Drawer
    if (deltaY > 30 && !isDrawerOpen) {
      setIsDrawerOpen(true)
    }
    // Swipe down (threshold 30px) -> Close Drawer
    else if (deltaY < -30 && isDrawerOpen) {
      setIsDrawerOpen(false)
    }

    touchStartY.current = null
  }

  // Filter apps in drawer by search query
  const filteredApps = useMemo(() => {
    if (!searchQuery.trim()) return ALL_DRAWER_APPS
    const q = searchQuery.toLowerCase().trim()
    return ALL_DRAWER_APPS.filter(app => 
      app.title.toLowerCase().includes(q) || app.category.toLowerCase().includes(q)
    )
  }, [searchQuery])

  const handleAppLaunch = (appId) => {
    openApp(appId)
    setIsDrawerOpen(false)
  }

  return (
    <div 
      className="mobile-homescreen"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-label="Mobile Home Screen"
    >
      {/* Clean Home Screen Surface (Center is clean wallpaper, no apps in middle) */}
      <div className="home-screen-surface">
        <div className="home-clean-center-area">
          {/* Subtle Year 2026 Badge directly on wallpaper */}
          <span className="home-2026-badge">Rijvan's Portfolio • 2026</span>
        </div>

        {/* Android-style Swipe-Up Indicator directly above bottom 5 apps */}
        <div className="home-bottom-swipe-zone">
          <button
            type="button"
            className="drawer-swipe-handle-btn"
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Swipe up or tap for all apps drawer"
          >
            <div className="swipe-chevron-icon">
              <i className="ri-arrow-up-s-line" />
            </div>
            <span className="swipe-handle-text">Swipe up for all apps</span>
            <span className="swipe-handle-pill" />
          </button>
        </div>
      </div>

      {/* Android-Style App Drawer Overlay */}
      <div 
        className={`app-drawer-backdrop ${isDrawerOpen ? 'open' : ''}`}
        onClick={() => setIsDrawerOpen(false)}
        aria-hidden={!isDrawerOpen}
      />

      {/* Android-Style App Drawer Sheet */}
      <div 
        className={`app-drawer-sheet ${isDrawerOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="All Applications Drawer"
      >
        {/* Drawer Drag Handle Bar */}
        <div 
          className="drawer-header-bar" 
          onClick={() => setIsDrawerOpen(false)}
          role="button"
          tabIndex={0}
          aria-label="Close drawer"
        >
          <span className="drawer-drag-pill" />
          <div className="drawer-title-row">
            <span className="drawer-heading">All Apps</span>
            <button
              type="button"
              className="drawer-close-btn"
              onClick={(e) => {
                e.stopPropagation()
                setIsDrawerOpen(false)
              }}
              aria-label="Close apps drawer"
            >
              <i className="ri-close-line" />
            </button>
          </div>
        </div>

        {/* App Search Bar */}
        <div className="drawer-search-wrapper">
          <i className="ri-search-line search-icon" aria-hidden="true" />
          <input
            type="text"
            className="drawer-search-input"
            placeholder="Search all apps..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search all applications"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
            >
              <i className="ri-close-circle-fill" />
            </button>
          )}
        </div>

        {/* Full Apps Grid inside Drawer */}
        <div className="drawer-apps-grid">
          {filteredApps.map((app) => {
            const isOpen = Boolean(windowState && windowState[app.id])

            return (
              <button
                key={app.id}
                type="button"
                className={`drawer-app-tile ${isOpen ? 'is-running' : ''}`}
                onClick={() => handleAppLaunch(app.id)}
                aria-label={`Launch ${app.title}`}
              >
                <div className={`drawer-icon-box ${app.className}`}>
                  <div className="icon-specular-glare" />
                  {app.icon ? (
                    <img src={app.icon} alt={app.title} draggable="false" />
                  ) : (
                    <i className={app.iconClass} />
                  )}
                  {isOpen && <span className="active-dot-indicator" />}
                </div>
                <span className="drawer-app-title">{app.title}</span>
                <span className="drawer-app-category">{app.category}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default MobileHomeScreen
