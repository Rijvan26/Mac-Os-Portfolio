import React, { useState, useEffect, useCallback } from 'react'
import Macwindow from './Macwindow'
import BrowserToolbar from './Browser/BrowserToolbar'
import BrowserHome from './Browser/BrowserHome'
import BrowserProjectsPage from './Browser/BrowserProjectsPage'
import BrowserAboutPage from './Browser/BrowserAboutPage'
import BrowserSkillsPage from './Browser/BrowserSkillsPage'
import BrowserResumePage from './Browser/BrowserResumePage'
import BrowserContactPage from './Browser/BrowserContactPage'
import BrowserExternalPage from './Browser/BrowserExternalPage'
import BrowserErrorPage from './Browser/BrowserErrorPage'
import { PORTFOLIO_ROUTES, resolveRoute } from './Browser/browserRoutes'
import './browser.scss'

const Browser = ({
  windowName = 'browser',
  setWindowState,
  toggleMaximize,
  isMaximized = false,
  isMinimized = false,
  isFocused = true,
  zIndex = 100,
  bringToFront,
  ...rest
}) => {
  // Navigation history stack: local to the browser window
  const [history, setHistory] = useState([PORTFOLIO_ROUTES.HOME])
  const [historyIndex, setHistoryIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const currentRoute = history[historyIndex] || PORTFOLIO_ROUTES.HOME
  const resolved = resolveRoute(currentRoute)

  const canGoBack = historyIndex > 0
  const canGoForward = historyIndex < history.length - 1

  // Navigate to a new internal route, external URL, or keyword search
  const navigateTo = useCallback((destination) => {
    if (!destination) return
    const target = resolveRoute(destination)

    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 200)

    setHistory((prev) => {
      // Truncate any forward history when branching to a new destination
      const nextHistory = prev.slice(0, historyIndex + 1)
      nextHistory.push(target.route)
      return nextHistory
    })
    setHistoryIndex((prev) => prev + 1)
  }, [historyIndex])

  const goBack = useCallback(() => {
    if (canGoBack) {
      setIsLoading(true)
      setTimeout(() => setIsLoading(false), 150)
      setHistoryIndex((prev) => Math.max(0, prev - 1))
    }
  }, [canGoBack])

  const goForward = useCallback(() => {
    if (canGoForward) {
      setIsLoading(true)
      setTimeout(() => setIsLoading(false), 150)
      setHistoryIndex((prev) => Math.min(history.length - 1, prev + 1))
    }
  }, [canGoForward, history.length])

  const reload = useCallback(() => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 240)
  }, [])

  // Global listener for cross-application browser dispatch (e.g. from Projects app)
  useEffect(() => {
    const handleCustomNavigate = (e) => {
      if (e.detail?.url) {
        navigateTo(e.detail.url)
      }
    }
    window.addEventListener('portfolio-browser-navigate', handleCustomNavigate)
    return () => window.removeEventListener('portfolio-browser-navigate', handleCustomNavigate)
  }, [navigateTo])

  // Native window opener helper for quick app jumps
  const handleOpenApp = (appId) => {
    if (setWindowState) {
      setWindowState((prev) => ({
        ...prev,
        [appId]: true,
        [`${appId}Minimized`]: false,
      }))
    }
    if (bringToFront) {
      bringToFront(appId)
    }
  }

  // Derive title from current route
  const getWindowTitle = () => {
    if (resolved.type === 'external') return 'External Resource — Safari'
    if (resolved.type === 'error') return 'Page Not Found — Safari'
    switch (resolved.route) {
      case PORTFOLIO_ROUTES.HOME: return 'Safari — Portfolio Start Page'
      case PORTFOLIO_ROUTES.PROJECTS: return 'Projects — Safari'
      case PORTFOLIO_ROUTES.ABOUT: return 'About Me — Safari'
      case PORTFOLIO_ROUTES.SKILLS: return 'Skills — Safari'
      case PORTFOLIO_ROUTES.RESUME: return 'Resume — Safari'
      case PORTFOLIO_ROUTES.CONTACT: return 'Contact — Safari'
      default: return 'Safari'
    }
  }

  // Render current page view based on route resolution
  const renderCurrentView = () => {
    if (resolved.type === 'error') {
      return (
        <BrowserErrorPage
          query={resolved.query}
          onNavigate={navigateTo}
        />
      )
    }

    if (resolved.type === 'external') {
      return (
        <BrowserExternalPage
          url={resolved.route}
          title={resolved.title}
          description={resolved.description}
          onGoBack={goBack}
          onNavigate={navigateTo}
        />
      )
    }

    switch (resolved.route) {
      case PORTFOLIO_ROUTES.HOME:
        return <BrowserHome onNavigate={navigateTo} onOpenApp={handleOpenApp} />
      case PORTFOLIO_ROUTES.PROJECTS:
        return <BrowserProjectsPage onNavigate={navigateTo} onOpenApp={handleOpenApp} />
      case PORTFOLIO_ROUTES.ABOUT:
        return <BrowserAboutPage onNavigate={navigateTo} onOpenApp={handleOpenApp} />
      case PORTFOLIO_ROUTES.SKILLS:
        return <BrowserSkillsPage onNavigate={navigateTo} />
      case PORTFOLIO_ROUTES.RESUME:
        return <BrowserResumePage onNavigate={navigateTo} onOpenApp={handleOpenApp} />
      case PORTFOLIO_ROUTES.CONTACT:
        return <BrowserContactPage onNavigate={navigateTo} />
      default:
        return <BrowserHome onNavigate={navigateTo} onOpenApp={handleOpenApp} />
    }
  }

  return (
    <Macwindow
      windowName={windowName}
      setWindowState={setWindowState}
      toggleMaximize={toggleMaximize}
      isMaximized={isMaximized}
      isMinimized={isMinimized}
      isFocused={isFocused}
      zIndex={zIndex}
      bringToFront={bringToFront}
      width="56rem"
      height="38rem"
      title={getWindowTitle()}
      {...rest}
    >
      <div className="safari-browser-container">
        {/* Safari Navigation Toolbar */}
        <BrowserToolbar
          currentRoute={currentRoute}
          onNavigate={navigateTo}
          canGoBack={canGoBack}
          canGoForward={canGoForward}
          onGoBack={goBack}
          onGoForward={goForward}
          onReload={reload}
          isLoading={isLoading}
        />

        {/* Browser Page Viewport */}
        <main className={`safari-viewport ${isLoading ? 'loading' : ''}`} tabIndex={-1}>
          {renderCurrentView()}
        </main>
      </div>
    </Macwindow>
  )
}

export default Browser
