import React, { useState } from 'react'
import "./dock.scss"

const DOCK_APPS = [
  {
    id: 'github',
    title: 'Projects',
    className: 'github',
    icon: '/docs-icons/github.svg',
    mobileDock: true,
    action: (setWindowState) => setWindowState(state => ({ ...state, github: true })),
  },
  {
    id: 'note',
    title: 'About Me',
    className: 'note',
    icon: '/docs-icons/note.svg',
    mobileDock: true,
    action: (setWindowState) => setWindowState(state => ({ ...state, note: true })),
  },
  {
    id: 'resume',
    title: 'Resume',
    className: 'pdf',
    icon: '/docs-icons/pdf.svg',
    mobileDock: false,
    action: (setWindowState) => setWindowState(state => ({ ...state, resume: true })),
  },
  {
    id: 'calender',
    title: 'Calendar',
    className: 'calender',
    icon: '/docs-icons/calender.svg',
    mobileDock: false,
    action: (setWindowState) => setWindowState(state => ({ ...state, calender: true })),
  },
  {
    id: 'spotify',
    title: 'Spotify',
    className: 'spotify',
    icon: '/docs-icons/spotify.svg',
    mobileDock: false,
    action: (setWindowState) => setWindowState(state => ({ ...state, spotify: true })),
  },
  {
    id: 'snake',
    title: 'Snake Game',
    className: 'snake',
    icon: '/docs-icons/snake.svg?v=2',
    mobileDock: false,
    action: (setWindowState) => setWindowState(state => ({ ...state, snake: true, snakeMaximized: true })),
  },
  {
    id: 'mail',
    title: 'Mail',
    className: 'mail',
    icon: '/docs-icons/mail.svg',
    windowKey: 'contact',
    mobileDock: true,
    action: (setWindowState) => setWindowState(state => ({ ...state, contact: true, contactMinimized: false })),
  },
  {
    id: 'browser',
    title: 'Safari',
    className: 'browser',
    icon: '/docs-icons/browser.svg',
    mobileDock: true,
    action: (setWindowState) => setWindowState(state => ({ ...state, browser: true })),
  },
  {
    id: 'cli',
    title: 'Terminal',
    className: 'cli',
    icon: '/docs-icons/cli.svg',
    mobileDock: false,
    action: (setWindowState) => setWindowState(state => ({ ...state, cli: true })),
  },
]

const Dock = ({ windowState, setWindowState, bringToFront }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [clickedIndex, setClickedIndex] = useState(null)

  const handleMouseEnter = (index) => {
    // Only apply hover magnification on devices with actual mouse hover support
    if (typeof window !== 'undefined' && window.matchMedia && !window.matchMedia('(hover: hover)').matches) {
      return
    }
    setHoveredIndex(index)
  }

  const getMagnification = (index) => {
    if (hoveredIndex === null) {
      return { 
        scale: 1, 
        translateY: 0, 
        zIndex: 1, 
        paddingInline: '0.28rem' 
      }
    }
    const distance = Math.abs(hoveredIndex - index)
    if (distance === 0) {
      return { 
        scale: 1.36, 
        translateY: -11, 
        zIndex: 30, 
        paddingInline: '0.78rem' 
      }
    }
    if (distance === 1) {
      return { 
        scale: 1.18, 
        translateY: -5, 
        zIndex: 20, 
        paddingInline: '0.50rem' 
      }
    }
    if (distance === 2) {
      return { 
        scale: 1.06, 
        translateY: -2, 
        zIndex: 10, 
        paddingInline: '0.36rem' 
      }
    }
    return { 
      scale: 1, 
      translateY: 0, 
      zIndex: 1, 
      paddingInline: '0.28rem' 
    }
  }

  const handleClick = (item, index) => {
    setClickedIndex(index)
    setTimeout(() => {
      setClickedIndex(null)
    }, 220)

    // Clear hover state on touch devices
    if (typeof window !== 'undefined' && window.matchMedia && !window.matchMedia('(hover: hover)').matches) {
      setHoveredIndex(null)
    }

    const targetKey = item.windowKey || item.id
    const isOpen = Boolean(windowState && windowState[targetKey])
    const isMinimized = Boolean(windowState && windowState[`${targetKey}Minimized`])

    if (isOpen && isMinimized) {
      // Restore minimized window
      setWindowState(state => ({
        ...state,
        [`${targetKey}Minimized`]: false
      }))
      if (bringToFront) bringToFront(targetKey)
    } else if (isOpen) {
      // Bring existing open window to front
      if (bringToFront) bringToFront(targetKey)
    } else {
      // Open window
      setWindowState(state => ({
        ...state,
        [targetKey]: true,
        [`${targetKey}Minimized`]: false,
        ...(targetKey === 'snake' ? { snakeMaximized: true } : {})
      }))
      if (bringToFront) bringToFront(targetKey)
    }
  }

  return (
    <footer 
      className="dock" 
      onMouseLeave={() => setHoveredIndex(null)}
      onTouchEnd={() => setTimeout(() => setHoveredIndex(null), 150)}
      role="toolbar"
      aria-label="Application Dock"
    >
      {DOCK_APPS.map((item, index) => {
        const { scale, translateY, zIndex, paddingInline } = getMagnification(index)
        const isClicked = clickedIndex === index
        const targetKey = item.windowKey || item.id
        const isActive = Boolean(windowState && windowState[targetKey])
        const isDirectHover = hoveredIndex === index
        const isMobileHidden = !item.mobileDock

        const transform = isClicked
          ? 'scale(0.92) translateY(2px)'
          : `scale(${scale}) translateY(${translateY}px)`

        return (
          <div
            key={item.id}
            className={`dock-item ${item.className || ''} ${isActive ? 'active' : ''} ${isClicked ? 'clicked' : ''} ${isMobileHidden ? 'mobile-hidden' : ''}`}
            style={{
              zIndex,
              paddingLeft: paddingInline,
              paddingRight: paddingInline,
            }}
            onMouseEnter={() => handleMouseEnter(index)}
            onClick={() => handleClick(item, index)}
            role="button"
            tabIndex={0}
            aria-label={item.title}
          >
            {/* Tooltip on hover */}
            <div
              className={`dock-tooltip ${isDirectHover ? 'visible' : ''}`}
              style={{
                transform: `translateX(-50%) translateY(${isDirectHover ? `${translateY - 6}px` : '4px'})`
              }}
            >
              {item.title}
            </div>

            {/* Application Icon */}
            <div
              className={`icon ${item.className}`}
              style={{ transform }}
            >
              <span className="icon-fill" aria-hidden="true" />
              <img src={item.icon} alt={item.title} draggable={false} />
            </div>

            {/* Active Application Indicator Dot */}
            <span 
              className={`active-dot ${isActive ? 'visible' : ''}`} 
              aria-hidden="true" 
            />
          </div>
        )
      })}
    </footer>
  )
}

export default Dock