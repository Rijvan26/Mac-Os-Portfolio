import React, { useState, useEffect, useRef } from 'react'
import { Rnd } from 'react-rnd'
import './macwindow.scss'

const defaultTitles = {
  github: 'GitHub — Projects',
  note: 'Notes — profile.config.ts',
  resume: 'Preview — Resume.pdf',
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
    return { x: 10, y: 45 }
  }
  const positions = {
    github: { x: 80, y: 46 },
    note: { x: 180, y: 50 },
    resume: { x: 240, y: 52 },
    spotify: { x: 300, y: 65 },
    snake: { x: 90, y: 42 },
    cli: { x: 110, y: 54 },
    calender: { x: 210, y: 56 },
    settings: { x: 140, y: 48 },
    browser: { x: 120, y: 46 },
    contact: { x: 200, y: 52 },
  }
  return positions[name] || { x: 140, y: 48 }
}

const getInitialSize = (w, h, initialY = 50) => {
  if (typeof window === 'undefined') return { width: w, height: h }
  const vw = window.innerWidth
  const vh = window.innerHeight

  if (vw < 640) {
    return {
      width: Math.min(vw - 20, 480),
      height: Math.min(vh - 110, 480)
    }
  }

  const pxWidth = typeof w === 'string' && w.endsWith('rem') ? parseFloat(w) * 16 : (typeof w === 'number' ? w : 700)
  const pxHeight = typeof h === 'string' && h.endsWith('rem') ? parseFloat(h) * 16 : (typeof h === 'number' ? h : 500)

  const maxSafeWidth = Math.max(320, vw - 40)
  // Ensure the window bottom stays comfortably above the Dock
  const maxSafeHeight = Math.max(240, vh - (initialY || 50) - 96)

  return {
    width: Math.min(pxWidth, maxSafeWidth),
    height: Math.min(pxHeight, maxSafeHeight)
  }
}

const Macwindow = ({ 
  children, 
  width = "34rem", 
  height = "25rem", 
  windowName, 
  setWindowState, 
  toggleMaximize, 
  isMaximized = false,
  isMinimized = false,
  isFocused = true,
  zIndex = 100,
  bringToFront,
  title
}) => {
  const [position, setPosition] = useState(() => getInitialPosition(windowName))
  const [size, setSize] = useState(() => {
    const initPos = getInitialPosition(windowName)
    return getInitialSize(width, height, initPos?.y || 50)
  })
  const [prevRect, setPrevRect] = useState(null)
  const [animState, setAnimState] = useState('anim-opening')
  const [isTransitioning, setIsTransitioning] = useState(false)
  
  const isClosingRef = useRef(false)
  const prevMinimizedRef = useRef(isMinimized)

  // 1. Initial Open Animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimState('idle')
    }, 280)
    return () => clearTimeout(timer)
  }, [])

  // 2. React to Minimize / Restore from outside (e.g. Dock click)
  useEffect(() => {
    if (prevMinimizedRef.current && !isMinimized) {
      // Window was restored from Dock
      setAnimState('anim-restoring')
      const timer = setTimeout(() => {
        setAnimState('idle')
      }, 280)
      return () => clearTimeout(timer)
    } else if (!prevMinimizedRef.current && isMinimized && animState !== 'anim-minimizing') {
      setAnimState('minimized')
    }
    prevMinimizedRef.current = isMinimized
  }, [isMinimized])

  // 3. Save dimensions before maximize, restore dimensions when restoring
  const handleToggleMaximize = () => {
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

  // 4. Smooth Close Animation (Red Button)
  const handleClose = (e) => {
    e.stopPropagation()
    if (isClosingRef.current) return
    isClosingRef.current = true

    setAnimState('anim-closing')
    setTimeout(() => {
      if (setWindowState) {
        setWindowState(state => ({
          ...state,
          [windowName]: false,
          [`${windowName}Minimized`]: false,
          [`${windowName}Maximized`]: false
        }))
      }
    }, 200)
  }

  // 5. Smooth Minimize Animation (Yellow Button)
  const handleMinimize = (e) => {
    e.stopPropagation()
    setAnimState('anim-minimizing')
    setTimeout(() => {
      setAnimState('minimized')
      if (setWindowState) {
        setWindowState(state => ({
          ...state,
          [`${windowName}Minimized`]: true
        }))
      }
    }, 260)
  }

  const handleWindowFocus = () => {
    if (bringToFront) {
      bringToFront(windowName)
    }
  }

  // If currently hidden/minimized after animation
  if (animState === 'minimized' && isMinimized) {
    return null
  }

  const displayTitle = title || defaultTitles[windowName] || 'rijvankhan~zx7'

  return (
    <Rnd
      className={`macwindow-rnd ${isMaximized ? 'is-maximized' : ''} ${isTransitioning ? 'maximizing-transition' : ''}`}
      style={{
        zIndex: isMaximized ? 1000 : zIndex,
      }}
      size={isMaximized 
        ? { width: '100%', height: 'calc(100vh - 30px)' } 
        : size
      }
      position={isMaximized ? { x: 0, y: 30 } : position}
      onDragStop={(e, d) => {
        if (!isMaximized) {
          const minY = 30
          const maxY = Math.max(minY, (window.innerHeight || 800) - 80)
          const maxX = Math.max(0, (window.innerWidth || 1200) - 80)
          setPosition({ 
            x: Math.min(Math.max(-40, d.x), maxX), 
            y: Math.max(minY, Math.min(d.y, maxY)) 
          })
        }
      }}
      onResizeStop={(e, direction, ref, delta, newPosition) => {
        if (!isMaximized) {
          setSize({ width: ref.style.width, height: ref.style.height })
          setPosition({
            x: newPosition.x,
            y: Math.max(30, newPosition.y)
          })
        }
      }}
      dragHandleClassName="window-titlebar"
      cancel=".dots, .dots *, button, a, input, select, textarea"
      disableDragging={isMaximized}
      enableResizing={!isMaximized}
      minWidth={280}
      minHeight={180}
      maxWidth={isMaximized ? '100%' : (typeof window !== 'undefined' ? Math.max(300, window.innerWidth - 10) : '100%')}
      maxHeight={isMaximized ? 'calc(100vh - 30px)' : (typeof window !== 'undefined' ? Math.max(240, window.innerHeight - 30) : '100%')}
      onMouseDownCapture={handleWindowFocus}
      onMouseDown={handleWindowFocus}
    >
      <div className={`window-wrapper ${animState}`}>
        <div className={`window ${isMaximized ? 'maximized' : ''} ${isFocused ? 'focused' : ''}`}>
          {/* Inactive Click Interceptor for nested iframes/components */}
          {!isFocused && (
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
              if (!e.target.closest('.dots')) {
                handleToggleMaximize()
              }
            }}
          >
            {/* Traffic Light Buttons */}
            <div className="dots">
              <div 
                className="red dot" 
                onClick={handleClose} 
                title="Close (Esc)" 
                role="button" 
                tabIndex={0}
              >
                <i className="ri-close-line"></i>
              </div>
              <div 
                className="yellow dot" 
                onClick={handleMinimize} 
                title="Minimize" 
                role="button" 
                tabIndex={0}
              >
                <i className="ri-subtract-line"></i>
              </div>
              <div 
                className="green dot" 
                onClick={handleToggleMaximize} 
                title={isMaximized ? "Restore" : "Maximize"} 
                role="button" 
                tabIndex={0}
              >
                <i className="ri-expand-diagonal-2-fill"></i>
              </div>
            </div>

            {/* Centered Window Title */}
            <div className="macusername">
              <h3>{displayTitle}</h3>
            </div>
          </div>

          {/* Window Main Body */}
          <div className="mainpage">
            {children}
          </div>
        </div>
      </div>
    </Rnd>
  )
}

export default Macwindow