import { useState, useEffect } from 'react'
import "./app.scss"
import { ThemeProvider } from './context/ThemeContext'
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
import InteractiveWallpaper from './components/Wallpaper/InteractiveWallpaper'
import PortfolioBootScreen from './components/Boot/PortfolioBootScreen'
import MobileHomeScreen from './components/Mobile/MobileHomeScreen'
import LockScreen from './components/LockScreen/LockScreen'

function AppContent() {
  const { wallpaper } = useWallpaper()
  const [isBooting, setIsBooting] = useState(true)
  const [isLocked, setIsLocked] = useState(true)

  // Consolidate everything into one state object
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

  // Open an app from Spotlight or elsewhere: restores if minimized, opens if closed, brings to front
  const openApp = (appId) => {
    setWindowState(prev => ({
      ...prev,
      [appId]: true,
      [`${appId}Minimized`]: false,
      ...(appId === 'snake' && !prev.snake ? { snakeMaximized: true } : {})
    }))
    bringToFront(appId)
  }

  // Cross-app opening event dispatcher
  useEffect(() => {
    const handleCustomOpenApp = (e) => {
      if (e.detail?.appId) {
        openApp(e.detail.appId)
      }
    }
    window.addEventListener('portfolio-open-app', handleCustomOpenApp)
    
    const handleLockEvent = () => setIsLocked(true)
    window.addEventListener('portfolio-lock-screen', handleLockEvent)

    return () => {
      window.removeEventListener('portfolio-open-app', handleCustomOpenApp)
      window.removeEventListener('portfolio-lock-screen', handleLockEvent)
    }
  }, [])

  // Keyboard shortcut: Escape closes focused window (only if Spotlight is NOT open)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (spotlightOpen) return // Let Spotlight handle Escape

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
    // Only defocus windows when clicking empty desktop area
    if (
      !e.target.closest('.macwindow-rnd') &&
      !e.target.closest('.dock') &&
      !e.target.closest('nav') &&
      !e.target.closest('.spotlight-container') &&
      !e.target.closest('.spotlight-overlay')
    ) {
      focusWindow(null)
    }
  }

  return (
    <>
      <main className="desktop-main" onMouseDown={handleDesktopMouseDown}>
      {/* Desktop Background Layer */}
      {wallpaper.id === 'interactive' ? (
        <InteractiveWallpaper />
      ) : (
        <div 
          className="desktop-wallpaper"
          style={{ backgroundImage: `url(${wallpaper.src})` }}
          aria-hidden="true"
        />
      )}
      <div className="desktop-overlay" aria-hidden="true" />

      {/* iOS-Style Mobile Home Screen App Grid */}
      <MobileHomeScreen 
        openApp={openApp} 
        windowState={windowState} 
      />

      <Nav 
        setWindowState={setWindowState} 
        bringToFront={bringToFront} 
        openApp={openApp}
        windowState={windowState}
        focusedWindow={focusedWindow}
        onOpenSpotlight={() => setSpotlightOpen(true)}
      />
      
      <Dock 
        windowState={windowState} 
        setWindowState={setWindowState} 
        toggleMaximize={toggleMaximize} 
        bringToFront={bringToFront}
      />

      {/* Passing state, focus, and z-index to all windows */}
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

      {/* macOS Spotlight Global Search */}
      <Spotlight 
        isOpen={spotlightOpen} 
        onClose={() => setSpotlightOpen(false)} 
        openApp={openApp}
      />
    </main>

    {/* macOS / iOS Lock Screen with Password System & 2026 */}
    <LockScreen 
      isLocked={!isBooting && isLocked} 
      onUnlock={() => setIsLocked(false)} 
      wallpaper={wallpaper} 
    />

    {/* Initial Portfolio Boot Screen */}
    {isBooting && (
      <PortfolioBootScreen onBootComplete={() => setIsBooting(false)} />
    )}
  </>
  )
}

function App() {
  return (
    <ThemeProvider>
      <WallpaperProvider>
        <AppContent />
      </WallpaperProvider>
    </ThemeProvider>
  )
}

export default App