import React, { useState, useEffect, useRef } from 'react'
import Macwindow from './Macwindow'
import './snake.scss'

const SNAKE_GAME_URL = 'https://snakerizzz.netlify.app/'

const Snake = ({
  windowName = 'snake',
  setWindowState,
  toggleMaximize,
  isMaximized = true,
  isMinimized = false,
  isFocused = true,
  zIndex = 100,
  bringToFront,
  ...rest
}) => {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const iframeRef = useRef(null)

  // Safety timeout in case network completely hangs (30s)
  useEffect(() => {
    if (!isLoading) return
    const timer = setTimeout(() => {
      if (isLoading) {
        setIsLoading(false)
        setHasError(true)
      }
    }, 30000)
    return () => clearTimeout(timer)
  }, [isLoading])

  const handleIframeLoad = () => {
    setIsLoading(false)
    setHasError(false)
  }

  const handleIframeError = () => {
    setIsLoading(false)
    setHasError(true)
  }

  const handleOpenExternal = () => {
    window.open(SNAKE_GAME_URL, '_blank', 'noopener,noreferrer')
  }

  return (
    <Macwindow
      windowName={windowName}
      title="Snake Game"
      setWindowState={setWindowState}
      toggleMaximize={toggleMaximize}
      isMaximized={isMaximized}
      isMinimized={isMinimized}
      isFocused={isFocused}
      zIndex={zIndex}
      bringToFront={bringToFront}
      width="54rem"
      height="36rem"
      {...rest}
    >
      <div className="snake-window-container">
        {/* Loading State Overlay */}
        {isLoading && !hasError && (
          <div className="snake-loading-overlay" aria-live="polite">
            <div className="snake-spinner" aria-hidden="true" />
            <div className="snake-loading-title">Snake Game</div>
            <div className="snake-loading-subtitle">Loading...</div>
          </div>
        )}

        {/* Embedding Failure Fallback */}
        {hasError && (
          <div className="snake-fallback-container" role="alert">
            <div className="fallback-icon" aria-hidden="true">
              <i className="ri-gamepad-line" />
            </div>
            <h3 className="fallback-title">Snake Game can't be embedded here.</h3>
            <p className="fallback-text">
              The external game server policy or browser security prevented embedded play.
              You can play the full game directly in a new tab.
            </p>
            <button
              type="button"
              className="fallback-btn"
              onClick={handleOpenExternal}
              autoFocus
            >
              <i className="ri-external-link-line" aria-hidden="true" />
              Play Snake Game
            </button>
          </div>
        )}

        {/* Embedded Game Iframe */}
        {!hasError && (
          <iframe
            ref={iframeRef}
            src={SNAKE_GAME_URL}
            title="Snake Game"
            className={`snake-iframe ${isLoading ? 'loading' : 'ready'}`}
            onLoad={handleIframeLoad}
            onError={handleIframeError}
            allow="autoplay; fullscreen"
          />
        )}
      </div>
    </Macwindow>
  )
}

export default Snake
