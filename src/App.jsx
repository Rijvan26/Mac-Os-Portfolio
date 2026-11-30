import { useState, useEffect } from 'react'
import "./app.scss"
import { ThemeProvider } from './context/ThemeContext'
import { GlitchProvider } from './context/GlitchContext'
import { WallpaperProvider, useWallpaper } from './context/WallpaperContext'
import Dock from './components/Dock'
import Nav from './components/Nav'
import Github from './components/Window/Github'
import Note from './components/Note'
import Resume from './components/Window/Resume'
import Spotify from './components/Window/Spotify'
import Snake from './components/Window/Snake'
import Cli from './components/Window/Cli'
import Calender from './components/Window/Calender'
import Settings from './components/Window/Settings'
import Browser from './components/Window/Browser'
import Contact from './components/Window/Contact'
import Spotlight from './components/Spotlight/Spotlight'
import PortfolioBootScreen from './components/Boot/PortfolioBootScreen'
import MobileHomeScreen from './components/Mobile/MobileHomeScreen'
import LockScreen from './components/LockScreen/LockScreen'
import FirstVisitTour from './components/Tour/FirstVisitTour'
import MobileDesktopModal from './components/MobileNotice/MobileDesktopModal'

// Glitch Reality UI Components
import GlitchText from './components/Glitch/GlitchText'
import CursorGlow from './components/Glitch/CursorGlow'
import { HERO_PROFILE } from './data/profile'
import { useIsMobile } from './hooks/useIsMobile'

// Dedicated Swappable Wallpaper System
import Wallpaper from './wallpapers/Wallpaper'
import MobilePortraitStage from './wallpapers/MobilePortraitStage'
import WallpaperPicker from './wallpapers/WallpaperPicker'

const WINDOW_KEYS = ['github', 'note', 'resume', 'spotify', 'snake', 'cli', 'calender', 'settings', 'browser', 'contact']

function AppContent() {
  const { openPicker, wallpaperId } = useWallpaper()
  const isMobile = useIsMobile()
  const [isBooting, setIsBooting] = useState(true)
  const [isLocked, setIsLocked] = useState(true)
  const [homeEntering, setHomeEntering] = useState(false)
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)

  // Consolidate window states
  const [windowState, setWindowState] = useState({
    github: false,
    note: false, 
    resume: false,
    spotify: false,
    snake: false,
    cli: false,
    calender: false,
    settings: false,
    browser: false,
    contact: false,
    githubMaximized: false,
    noteMaximized: false,
    resumeMaximized: false,
    spotifyMaximized: false,
    snakeMaximized: true,
    cliMaximized: false,
    calenderMaximized: false,
    settingsMaximized: false,
    browserMaximized: false,
    contactMaximized: false,
    githubMinimized: false,
    noteMinimized: false,
    resumeMinimized: false,
    spotifyMinimized: false,
    snakeMinimized: false,
    cliMinimized: false,
    calenderMinimized: false,
    settingsMinimized: false,
    browserMinimized: false,
    contactMinimized: false,
  })

  // Window Focus & Z-Order state
  const [focusedWindow, setFocusedWindow] = useState('cli')
  const [zOrder, setZOrder] = useState(['cli'])

  // Spotlight search visibility
  const [spotlightOpen, setSpotlightOpen] = useState(false)

  const focusWindow = (windowName) => {
    if (!windowName) {
      setFocusedWindow(null)
      return
    }
    setFocusedWindow(windowName)
    setZOrder(prev => {
      const filtered = prev.filter(name => name !== windowName)
      return [...filtered, windowName]
    })
  }

  const bringToFront = focusWindow

  // Open an app from Spotlight or elsewhere
  const openApp = (appId) => {
    setWindowState(prev => ({
      ...prev,
      [appId]: true,
      [`${appId}Minimized`]: false,
      ...(appId === 'snake' && !prev.snake ? { snakeMaximized: true } : {})
    }))
    bringToFront(appId)
  }

  const handleUnlock = () => {
    setIsLocked(false)
    setHomeEntering(true)
    setTimeout(() => {
      setHomeEntering(false)
    }, 1050)
  }

  const handleLock = () => {
    setWindowState({
      github: false,
      note: false, 
      resume: false,
      spotify: false,
      snake: false,
      cli: false,
      calender: false,
      settings: false,
      browser: false,
      contact: false,
      githubMaximized: false,
      noteMaximized: false,
      resumeMaximized: false,
      spotifyMaximized: false,
      snakeMaximized: true,
      cliMaximized: false,
      calenderMaximized: false,
      settingsMaximized: false,
      browserMaximized: false,
      contactMaximized: false,
      githubMinimized: false,
      noteMinimized: false,
      resumeMinimized: false,
      spotifyMinimized: false,
      snakeMinimized: false,
      cliMinimized: false,
      calenderMinimized: false,
      settingsMinimized: false,
      browserMinimized: false,
      contactMinimized: false,
    })
    setFocusedWindow(null)
    setMobileDrawerOpen(false)
    setIsLocked(true)
  }

  // Pause wallpaper loops only while a window is maximized (desktop), or any window/drawer open (mobile)
  const anyWindowMaximized = WINDOW_KEYS.some(
    (k) => windowState[k] === true && !windowState[`${k}Minimized`] && windowState[`${k}Maximized`] === true
  )
  const anyWindowOpen = WINDOW_KEYS.some(
    (k) => windowState[k] === true && !windowState[`${k}Minimized`]
  )
  const useMobilePortraitStage = isMobile && wallpaperId === 'glitch-portrait'

  // Track if any window is open to suppress HUD micro text on desktop
  useEffect(() => {
    const hasOpen = WINDOW_KEYS.some((k) => windowState[k] === true)
    document.body.classList.toggle('has-open-windows', hasOpen)
  }, [windowState])

  // Cross-app opening event dispatcher & lock handler
  useEffect(() => {
    const handleCustomOpenApp = (e) => {
      if (e.detail?.appId) {
        openApp(e.detail.appId)
      }
    }
    window.addEventListener('portfolio-open-app', handleCustomOpenApp)
    
    const handleLockEvent = () => handleLock()
    window.addEventListener('portfolio-lock-screen', handleLockEvent)

    return () => {
      window.removeEventListener('portfolio-open-app', handleCustomOpenApp)
      window.removeEventListener('portfolio-lock-screen', handleLockEvent)
    }
  }, [])

  // Keyboard shortcut: Escape closes focused window
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (spotlightOpen) return

      if (e.key === 'Escape' && focusedWindow) {
        if (windowState[focusedWindow] && !windowState[`${focusedWindow}Minimized`]) {
          setWindowState(prev => ({
            ...prev,
            [focusedWindow]: false,
            [`${focusedWindow}Minimized`]: false,
            [`${focusedWindow}Maximized`]: false
          }))
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [focusedWindow, windowState, spotlightOpen])

  // Global keyboard shortcuts: Spotlight (Cmd/Ctrl + Space, or Cmd/Ctrl + K fallback)
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      const isCmdOrCtrl = e.metaKey || e.ctrlKey
      const isSpace = e.code === 'Space' || e.key === ' ' || e.keyCode === 32

      if (isCmdOrCtrl && isSpace) {
        e.preventDefault()
        e.stopPropagation()
        setSpotlightOpen(prev => !prev)
        return
      }

      if (isCmdOrCtrl && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault()
        e.stopPropagation()
        setSpotlightOpen(prev => !prev)
        return
      }
    }

    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => window.removeEventListener('keydown', handleGlobalKeyDown)
  }, [])

  // Single toggle function for maximize/restore
  const toggleMaximize = (windowName) => {
    setWindowState(prev => ({
      ...prev,
      [`${windowName}Maximized`]: !prev[`${windowName}Maximized`]
    }))
    bringToFront(windowName)
  }

  const getZIndex = (name) => {
    const index = zOrder.indexOf(name)
    const isFocused = focusedWindow === name
    const base = 100 + (index !== -1 ? index * 10 : 0)
    return isFocused ? base + 50 : base
  }

  const handleDesktopMouseDown = (e) => {
    if (
      !e.target.closest('.macwindow-rnd') &&
      !e.target.closest('.dock') &&
      !e.target.closest('nav') &&
      !e.target.closest('.spotlight-container') &&
      !e.target.closest('.spotlight-overlay') &&
      !e.target.closest('.wallpaper-picker-panel')
    ) {
      focusWindow(null)
    }
  }

  // Right-click on empty desktop opens "Change Wallpaper..."
  const handleContextMenu = (e) => {
    if (
      !e.target.closest('.macwindow-rnd') &&
      !e.target.closest('.dock') &&
      !e.target.closest('nav') &&
      !e.target.closest('.spotlight-container') &&
      !e.target.closest('.wallpaper-picker-panel') &&
      !e.target.closest('form') &&
      !e.target.closest('input') &&
      !e.target.closest('button') &&
      !e.target.closest('a')
    ) {
      e.preventDefault()
      openPicker()
    }
  }

  return (
    <div className={`app-shell ${homeEntering ? 'home-choreo-enter' : ''}`}>
      {/* Desktop full-viewport wallpaper (on mobile portrait mode, stage lives in-flow inside content row) */}
      {!useMobilePortraitStage && (
        <div className="wallpaper-choreo-wrap">
          <Wallpaper paused={anyWindowMaximized || mobileDrawerOpen} />
        </div>
      )}

      {/* Interactive Cursor Glow (Desktop Only) */}
      <CursorGlow />

      {/* Corner Brackets on Screen */}
      <div className="screen-corner-brackets" aria-hidden="true">
        <span className="corner-bracket top-left" />
        <span className="corner-bracket top-right" />
        <span className="corner-bracket bottom-left" />
        <span className="corner-bracket bottom-right" />
      </div>

      {/* Main Desktop Space (z-index >= 10, hidden while locked so lockscreen sits cleanly over wallpaper) */}
      {!isLocked && (
      <main
        className="desktop-main"
        onMouseDown={handleDesktopMouseDown}
        onContextMenu={handleContextMenu}
      >
        {/* Row 1 (auto): Top Menubar */}
        <Nav
          setWindowState={setWindowState}
          bringToFront={bringToFront}
          openApp={openApp}
          windowState={windowState}
          focusedWindow={focusedWindow}
          onOpenSpotlight={() => setSpotlightOpen(true)}
          onLock={handleLock}
        />

        {/* Row 2 (minmax(0, 1fr) on mobile, display: contents on desktop): Portrait Stage + Hero Card */}
        <div className="mobile-scroll-content">
          {useMobilePortraitStage && (
            <MobilePortraitStage paused={anyWindowOpen || mobileDrawerOpen} />
          )}

          {/* Hero Card */}
          <section className="desktop-hero" role="region" aria-label="Hero Introduction">
            {/* 1. Status Pill */}
            <div className="hero-status-pill choreo-item choreo-pill">
              <span className="pulsing-green-dot" aria-hidden="true" />
              <span className="status-pill-text">{HERO_PROFILE.availabilityText}</span>
            </div>

            {/* 2. Welcome label */}
            <span className="hero-welcome choreo-item choreo-label">
              {HERO_PROFILE.welcomeLabel}
            </span>

            {/* 3. Glitch Title */}
            <h1 className="hero-title choreo-item choreo-title">
              <GlitchText text={HERO_PROFILE.title}>{HERO_PROFILE.title}</GlitchText>
            </h1>

            {/* 4. Role Tag */}
            <div className="hero-tag choreo-item choreo-tag">
              <span>{HERO_PROFILE.roleTag}</span>
            </div>

            {/* 5. Intro Line */}
            <p className="hero-intro choreo-item choreo-intro">
              {HERO_PROFILE.intro}
            </p>

            {/* 6. Buttons + Social Links */}
            <div className="hero-actions-block choreo-item choreo-buttons">
              <div className="hero-action-buttons">
                <button
                  type="button"
                  className="hero-btn hero-btn-primary"
                  onClick={() => openApp('github')}
                >
                  <i className="ri-folder-line" aria-hidden="true" />
                  <span>View projects</span>
                  <i className="ri-arrow-right-line btn-arrow-icon" aria-hidden="true" />
                </button>

                <a
                  href={HERO_PROFILE.resumeUrl}
                  download={HERO_PROFILE.resumeFilename}
                  className="hero-btn hero-btn-outlined"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="ri-download-line" aria-hidden="true" />
                  <span>Resume</span>
                </a>

                <button
                  type="button"
                  className="hero-btn hero-btn-outlined"
                  onClick={() => openApp('contact')}
                >
                  <i className="ri-mail-send-line" aria-hidden="true" />
                  <span>Contact</span>
                </button>
              </div>

              <div className="hero-social-row" aria-label="Social links">
                {HERO_PROFILE.socials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.href}
                    target={soc.id === 'email' ? undefined : '_blank'}
                    rel={soc.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="hero-social-link"
                    aria-label={soc.label}
                    title={soc.label}
                  >
                    <i className={soc.icon} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* 7. Divider + 3-column Stats Row */}
            <div className="hero-stats-block choreo-item choreo-stats">
              <div className="hero-divider" aria-hidden="true" />
              <div className="hero-stats-row">
                {HERO_PROFILE.stats.map((stat) => (
                  <div key={stat.label} className="hero-stat-item">
                    <span className="hero-stat-value">{stat.value}</span>
                    <span className="hero-stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Row 3 (auto on mobile): Apps Drawer Handle Bar (28px row below card) */}
        {isMobile && (
          <div
            className="mobile-apps-handle-row"
            onTouchStart={(e) => {
              e.currentTarget.dataset.ty = String(e.touches[0].clientY)
            }}
            onTouchEnd={(e) => {
              const startY = Number(e.currentTarget.dataset.ty || 0)
              if (startY && startY - e.changedTouches[0].clientY > 24) {
                setMobileDrawerOpen(true)
              }
            }}
          >
            <button
              type="button"
              className="mobile-apps-handle-btn"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Open all apps drawer"
            >
              <span className="mobile-handle-bar" aria-hidden="true" />
              <span className="mobile-handle-label">Swipe up for all apps</span>
            </button>
          </div>
        )}

        {/* Row 4 (auto): Dock */}
        <Dock
          windowState={windowState}
          setWindowState={setWindowState}
          toggleMaximize={toggleMaximize}
          bringToFront={bringToFront}
          onOpenAllApps={() => setMobileDrawerOpen(true)}
        />

        {/* Mobile App Drawer Sheet */}
        <MobileHomeScreen
          openApp={openApp}
          windowState={windowState}
          isDrawerOpen={mobileDrawerOpen}
          setIsDrawerOpen={setMobileDrawerOpen}
        />

        {/* Windows */}
        {windowState.github && (
          <Github 
            windowName="github" 
            setWindowState={setWindowState} 
            toggleMaximize={toggleMaximize} 
            isMaximized={windowState.githubMaximized}
            isMinimized={windowState.githubMinimized}
            isFocused={focusedWindow === 'github'}
            zIndex={getZIndex('github')}
            bringToFront={bringToFront}
          />
        )}
        
        {windowState.note && (
          <Note 
            windowName="note" 
            setWindowState={setWindowState} 
            toggleMaximize={toggleMaximize} 
            isMaximized={windowState.noteMaximized}
            isMinimized={windowState.noteMinimized}
            isFocused={focusedWindow === 'note'}
            zIndex={getZIndex('note')}
            bringToFront={bringToFront}
          />
        )}
        
        {windowState.resume && (
          <Resume 
            windowName="resume" 
            setWindowState={setWindowState} 
            toggleMaximize={toggleMaximize} 
            isMaximized={windowState.resumeMaximized}
            isMinimized={windowState.resumeMinimized}
            isFocused={focusedWindow === 'resume'}
            zIndex={getZIndex('resume')}
            bringToFront={bringToFront}
          />
        )}
        
        {windowState.spotify && (
          <Spotify 
            windowName="spotify" 
            setWindowState={setWindowState} 
            toggleMaximize={toggleMaximize} 
            isMaximized={windowState.spotifyMaximized}
            isMinimized={windowState.spotifyMinimized}
            isFocused={focusedWindow === 'spotify'}
            zIndex={getZIndex('spotify')}
            bringToFront={bringToFront}
          />
        )}
        
        {windowState.snake && (
          <Snake 
            windowName="snake" 
            setWindowState={setWindowState} 
            toggleMaximize={toggleMaximize} 
            isMaximized={windowState.snakeMaximized}
            isMinimized={windowState.snakeMinimized}
            isFocused={focusedWindow === 'snake'}
            zIndex={getZIndex('snake')}
            bringToFront={bringToFront}
          />
        )}
        
        {windowState.cli && (
          <Cli 
            windowName="cli" 
            setWindowState={setWindowState} 
            toggleMaximize={toggleMaximize} 
            isMaximized={windowState.cliMaximized}
            isMinimized={windowState.cliMinimized}
            isFocused={focusedWindow === 'cli'}
            zIndex={getZIndex('cli')}
            bringToFront={bringToFront}
          />
        )}

        {windowState.calender && (
          <Calender 
            windowName="calender" 
            setWindowState={setWindowState} 
            toggleMaximize={toggleMaximize} 
            isMaximized={windowState.calenderMaximized}
            isMinimized={windowState.calenderMinimized}
            isFocused={focusedWindow === 'calender'}
            zIndex={getZIndex('calender')}
            bringToFront={bringToFront}
          />
        )}

        {windowState.settings && (
          <Settings 
            windowName="settings" 
            setWindowState={setWindowState} 
            toggleMaximize={toggleMaximize} 
            isMaximized={windowState.settingsMaximized}
            isMinimized={windowState.settingsMinimized}
            isFocused={focusedWindow === 'settings'}
            zIndex={getZIndex('settings')}
            bringToFront={bringToFront}
          />
        )}

        {windowState.browser && (
          <Browser 
            windowName="browser" 
            setWindowState={setWindowState} 
            toggleMaximize={toggleMaximize} 
            isMaximized={windowState.browserMaximized}
            isMinimized={windowState.browserMinimized}
            isFocused={focusedWindow === 'browser'}
            zIndex={getZIndex('browser')}
            bringToFront={bringToFront}
          />
        )}

        {windowState.contact && (
          <Contact 
            windowName="contact" 
            setWindowState={setWindowState} 
            toggleMaximize={toggleMaximize} 
            isMaximized={windowState.contactMaximized}
            isMinimized={windowState.contactMinimized}
            isFocused={focusedWindow === 'contact'}
            zIndex={getZIndex('contact')}
            bringToFront={bringToFront}
          />
        )}

        {/* Spotlight Search */}
        <Spotlight 
          isOpen={spotlightOpen} 
          onClose={() => setSpotlightOpen(false)} 
          openApp={openApp}
        />
      </main>
      )}

      {/* Wallpaper Picker Modal Studio */}
      <WallpaperPicker />

      {/* Security Access Lock Screen */}
      <LockScreen 
        isLocked={!isBooting && isLocked} 
        onUnlock={handleUnlock} 
      />

      {/* First-Visit Interactive Coach Marks Tour */}
      <FirstVisitTour isHomeActive={!isBooting && !isLocked} />

      {/* Mobile Modal: Open on Desktop (only after unlock) */}
      {!isBooting && !isLocked && <MobileDesktopModal />}

      {/* Glitch Boot Terminal */}
      {isBooting && (
        <PortfolioBootScreen onBootComplete={() => setIsBooting(false)} />
      )}
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <GlitchProvider>
        <WallpaperProvider>
          <AppContent />
        </WallpaperProvider>
      </GlitchProvider>
    </ThemeProvider>
  )
}

export default App
