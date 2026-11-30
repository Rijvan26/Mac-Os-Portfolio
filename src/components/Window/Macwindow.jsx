import React, { useState, useEffect, useRef } from 'react'
import { Rnd } from 'react-rnd'
import GlitchText from '../Glitch/GlitchText'
import { useIsMobile } from '../../hooks/useIsMobile'
import './macwindow.scss'

const defaultTitles = {
  github: 'Projects',
  note: 'About Me',
  resume: 'Preview — Rijvan_Khan_Resume.pdf',
  spotify: 'Spotify',
  snake: 'Snake Game',
  cli: 'Terminal — rijvankhan~zx7',
  calender: 'Calendar',
  settings: 'System Settings',
  browser: 'Safari — Portfolio',
  contact: 'Contact — Get in Touch',
}

const getInitialPosition = (name) => {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640
  if (isMobile) {
    return { x: 8, y: 40 }
  }
  const positions = {
    github: { x: 70, y: 46 },
    note: { x: 160, y: 50 },
    resume: { x: 220, y: 52 },
    spotify: { x: 280, y: 65 },
    snake: { x: 80, y: 42 },
    cli: { x: 100, y: 54 },
    calender: { x: 36, y: 44 },
    settings: { x: 130, y: 48 },
    browser: { x: 110, y: 46 },
    contact: { x: 190, y: 52 },
  }
  return positions[name] || { x: 130, y: 48 }
}

const getInitialSize = (w, h) => {
  if (typeof window === 'undefined') return { width: w, height: h }
  const vw = window.innerWidth
  const vh = window.innerHeight

  if (vw < 640) {
    return {
      width: Math.min(vw - 16, 480),
      height: Math.min(vh - 90, 520),
    }
  }

  const pxWidth = typeof w === 'string' && w.endsWith('rem') ? parseFloat(w) * 16 : typeof w === 'number' ? w : 700
  const pxHeight = typeof h === 'string' && h.endsWith('rem') ? parseFloat(h) * 16 : typeof h === 'number' ? h : 500

  const maxSafeWidth = Math.max(320, vw - 36)
  const maxSafeHeight = Math.max(240, vh - 28 - 84 - 32)

  return {
    width: Math.min(pxWidth, maxSafeWidth),
    height: Math.min(pxHeight, maxSafeHeight),
  }
}

const Macwindow = ({
  children,
  width = '34rem',
  height = '25rem',
  windowName,
  setWindowState,
  toggleMaximize,
  isMaximized = false,
  isMinimized = false,
  isFocused = true,
  zIndex = 100,
  bringToFront,
  title,
}) => {
  const isMobile = useIsMobile()
  const [position, setPosition] = useState(() => getInitialPosition(windowName))
  const [size, setSize] = useState(() => getInitialSize(width, height))
  const [prevRect, setPrevRect] = useState(null)
  const [animState, setAnimState] = useState('anim-opening')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [swipeY, setSwipeY] = useState(0)
  const [isSwiping, setIsSwiping] = useState(false)

  const isClosingRef = useRef(false)
  const prevMinimizedRef = useRef(isMinimized)
  const swipeStartYRef = useRef(null)

  // 1. Initial Open Animation (220ms scale + fade)
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimState('idle')
    }, 220)
    return () => clearTimeout(timer)
  }, [])

  // 2. React to Minimize / Restore from outside (e.g. Dock click)
  useEffect(() => {
    let raf = null
    let timer = null
    if (prevMinimizedRef.current && !isMinimized) {
      raf = requestAnimationFrame(() => setAnimState('anim-restoring'))
      timer = setTimeout(() => {
        setAnimState('idle')
      }, 280)
    } else if (!prevMinimizedRef.current && isMinimized && animState !== 'anim-minimizing') {
      raf = requestAnimationFrame(() => setAnimState('minimized'))
    }
    prevMinimizedRef.current = isMinimized
    return () => {
      if (raf) cancelAnimationFrame(raf)
      if (timer) clearTimeout(timer)
    }
  }, [isMinimized, animState])

  // 3. Save dimensions before maximize, restore dimensions when restoring
  const handleToggleMaximize = () => {
    if (isMobile) return
    setIsTransitioning(true)
    setTimeout(() => setIsTransitioning(false), 320)

    if (!isMaximized) {
      setPrevRect({ position: { ...position }, size: { ...size } })
    } else if (prevRect) {
      setPosition(prevRect.position)
      setSize(prevRect.size)
    }

    if (toggleMaximize) {
      toggleMaximize(windowName)
    }
  }

  // 4. Smooth Close Animation
  const handleClose = (e) => {
    if (e) e.stopPropagation()
    if (isClosingRef.current) return
    isClosingRef.current = true

    setAnimState('anim-closing')
    setTimeout(() => {
      if (setWindowState) {
        setWindowState((state) => ({
          ...state,
          [windowName]: false,
          [`${windowName}Minimized`]: false,
          [`${windowName}Maximized`]: false,
        }))
      }
    }, 200)
  }

  // 5. Minimize
  const handleMinimize = (e) => {
    if (e) e.stopPropagation()
    setAnimState('anim-minimizing')
    setTimeout(() => {
      setAnimState('minimized')
      if (setWindowState) {
        setWindowState((state) => ({
          ...state,
          [`${windowName}Minimized`]: true,
        }))
      }
    }, 260)
  }

  const handleWindowFocus = () => {
    if (bringToFront) {
      bringToFront(windowName)
    }
  }

  // Mobile swipe-down-to-close on title bar (threshold 120px)
  const handleTitleTouchStart = (e) => {
    if (!isMobile || e.target.closest('button, .dots, .window-close-action-btn')) return
    swipeStartYRef.current = e.touches[0].clientY
    setIsSwiping(true)
  }

  const handleTitleTouchMove = (e) => {
    if (!isMobile || swipeStartYRef.current === null) return
    const delta = Math.max(0, e.touches[0].clientY - swipeStartYRef.current)
    setSwipeY(delta)
  }

  const handleTitleTouchEnd = () => {
    if (!isMobile || swipeStartYRef.current === null) return
    const finalDelta = swipeY
    swipeStartYRef.current = null
    setIsSwiping(false)
    if (finalDelta >= 120) {
      handleClose()
    } else {
      setSwipeY(0)
    }
  }

  if (animState === 'minimized' && isMinimized) {
    return null
  }

  const displayTitle = title || defaultTitles[windowName] || 'rijvankhan~zx7'

  const windowBody = (
    <div
      className={`window-wrapper ${animState} ${isSwiping ? 'is-swiping' : ''}`}
      style={swipeY > 0 ? { transform: `translateY(${swipeY}px)` } : undefined}
    >
      <div className={`window ${isMaximized && !isMobile ? 'maximized' : ''} ${isFocused ? 'focused' : ''}`}>
        {/* Inactive Click Interceptor */}
        {!isFocused && !isMobile && (
          <div
            className="window-inactive-overlay"
            onClick={handleWindowFocus}
            onMouseDown={handleWindowFocus}
            aria-hidden="true"
          />
        )}

        {/* Title Bar */}
        <div
          className="nav window-titlebar"
          onDoubleClick={(e) => {
            if (!isMobile && !e.target.closest('.dots') && !e.target.closest('.window-close-action-btn')) {
              handleToggleMaximize()
            }
          }}
          onTouchStart={handleTitleTouchStart}
          onTouchMove={handleTitleTouchMove}
          onTouchEnd={handleTitleTouchEnd}
        >
          {/* Traffic Light Buttons (Desktop) / Sheet Pill (Mobile) */}
          <div className="dots">
            <div className="red dot" onClick={handleClose} title="Close (Esc)" role="button" tabIndex={0}>
              <i className="ri-close-line"></i>
            </div>
            <div className="yellow dot" onClick={handleMinimize} title="Minimize" role="button" tabIndex={0}>
              <i className="ri-subtract-line"></i>
            </div>
            <div
              className="green dot"
              onClick={handleToggleMaximize}
              title={isMaximized ? 'Restore' : 'Maximize'}
              role="button"
              tabIndex={0}
            >
              <i className="ri-expand-diagonal-2-fill"></i>
            </div>
          </div>

          {isMobile && <span className="mobile-sheet-grabber" aria-hidden="true" />}

          {/* Centered Window Title with GlitchText */}
          <div className="macusername">
            <h3 title={displayTitle}>
              <GlitchText text={displayTitle} />
            </h3>
          </div>

          {/* Right-aligned Close button (44px tap target on mobile) */}
          <button
            type="button"
            className="window-close-action-btn"
            onClick={handleClose}
            title="Close Window (Esc)"
            aria-label="Close"
          >
            <span className="close-label-desktop">× CLOSE</span>
            <span className="close-label-mobile">Close</span>
          </button>
        </div>

        {/* Window Main Body */}
        <div className="mainpage">{children}</div>
      </div>
    </div>
  )

  if (isMobile) {
    return (
      <div
        className="macwindow-rnd is-mobile-sheet"
        style={{ zIndex }}
        onMouseDownCapture={handleWindowFocus}
      >
        {windowBody}
      </div>
    )
  }

  return (
    <Rnd
      className={`macwindow-rnd ${isMaximized ? 'is-maximized' : ''} ${isTransitioning ? 'maximizing-transition' : ''}`}
      style={{ zIndex }}
      size={isMaximized ? { width: '100%', height: 'calc(100vh - 28px - 84px - 16px)' } : size}
      position={isMaximized ? { x: 0, y: 32 } : position}
      onDragStop={(e, d) => {
        if (!isMaximized) {
          const minY = 30
          const maxY = Math.max(minY, (window.innerHeight || 800) - 80)
          const maxX = Math.max(0, (window.innerWidth || 1200) - 80)
          setPosition({
            x: Math.min(Math.max(-40, d.x), maxX),
            y: Math.max(minY, Math.min(d.y, maxY)),
          })
        }
      }}
      onResizeStop={(e, direction, ref, delta, newPosition) => {
        if (!isMaximized) {
          setSize({ width: ref.style.width, height: ref.style.height })
          setPosition({
            x: newPosition.x,
            y: Math.max(30, newPosition.y),
          })
        }
      }}
      dragHandleClassName="window-titlebar"
      cancel=".dots, .dots *, .window-close-action-btn, button, a, input, select, textarea"
      disableDragging={isMaximized}
      enableResizing={!isMaximized}
      minWidth={280}
      minHeight={180}
      maxWidth={isMaximized ? '100%' : typeof window !== 'undefined' ? Math.max(300, window.innerWidth - 10) : '100%'}
      maxHeight={isMaximized ? 'calc(100vh - 30px)' : typeof window !== 'undefined' ? Math.max(240, window.innerHeight - 30) : '100%'}
      onMouseDownCapture={handleWindowFocus}
      onMouseDown={handleWindowFocus}
    >
      {windowBody}
    </Rnd>
  )
}

export default Macwindow
