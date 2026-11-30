import React, { useState, useRef, useEffect } from 'react'
import './dock.scss'

const DOCK_APPS = [
  {
    id: 'github',
    title: 'Projects',
    className: 'github',
    icon: '/docs-icons/github.svg',
    kind: 'mono',
    mobileDock: true,
  },
  {
    id: 'note',
    title: 'About Me',
    className: 'note',
    icon: '/docs-icons/note.svg',
    kind: 'mono',
    mobileDock: true,
  },
  {
    id: 'resume',
    title: 'Resume',
    className: 'pdf',
    icon: '/docs-icons/pdf.svg',
    kind: 'mono',
    mobileDock: false,
  },
  {
    id: 'calender',
    title: 'Calendar',
    className: 'calender',
    icon: '/docs-icons/calender.svg',
    kind: 'mono',
    mobileDock: false,
  },
  {
    id: 'spotify',
    title: 'Spotify',
    className: 'spotify',
    icon: '/docs-icons/spotify.svg',
    kind: 'brand-spotify',
    mobileDock: false,
  },
  {
    id: 'snake',
    title: 'Snake Game',
    className: 'snake',
    icon: '/docs-icons/snake.svg?v=2',
    kind: 'snake-mono',
    mobileDock: false,
  },
  {
    id: 'mail',
    title: 'Mail',
    className: 'mail',
    icon: '/docs-icons/mail.svg',
    kind: 'mono',
    windowKey: 'contact',
    mobileDock: true,
  },
  {
    id: 'browser',
    title: 'Safari',
    className: 'browser',
    icon: '/docs-icons/browser.svg',
    kind: 'brand-img',
    mobileDock: true,
  },
  {
    id: 'cli',
    title: 'Terminal',
    className: 'cli',
    icon: '/docs-icons/cli.svg',
    kind: 'mono',
    mobileDock: false,
  },
  {
    id: 'all-apps',
    title: 'All Apps',
    className: 'all-apps',
    kind: 'mobile-all-apps',
    mobileDock: true,
    mobileOnly: true,
  },
]

const SnakeIcon = () => (
  <svg
    className="dock-svg-icon"
    viewBox="0 0 64 64"
    width="28"
    height="28"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M48 15 C44.5 15 40.5 16.5 32 16.5 C23.5 16.5 19.5 15 16 15 C8 15 3 21.5 3 30.5 C3 41.5 10.5 51 17.5 51 C21.5 51 24.5 47 26.5 42 L37.5 42 C39.5 47 42.5 51 46.5 51 C53.5 51 61 41.5 61 30.5 C61 21.5 56 15 48 15 Z"
      fill="currentColor"
    />
    <path d="M19 25 H15 V28 H12 V32 H15 V35 H19 V32 H22 V28 H19 Z" fill="var(--icon-tile)" />
    <circle cx="48" cy="25.5" r="2.2" fill="var(--icon-tile)" />
    <circle cx="43.5" cy="30" r="2.2" fill="var(--icon-tile)" />
    <circle cx="52.5" cy="30" r="2.2" fill="var(--icon-tile)" />
    <circle cx="48" cy="34.5" r="2.2" fill="var(--icon-tile)" />
    <rect x="29" y="27" width="6" height="3" rx="1.5" fill="var(--icon-tile)" opacity="0.85" />
    <circle cx="28" cy="34" r="1.6" fill="var(--accent)" />
    <circle cx="36" cy="34" r="1.6" fill="var(--accent)" />
  </svg>
)

const Dock = ({ windowState, setWindowState, bringToFront, onOpenAllApps }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [bouncingIndex, setBouncingIndex] = useState(null)
  const bounceTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (bounceTimerRef.current) clearTimeout(bounceTimerRef.current)
    }
  }, [])

  const canMagnify = () => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    const hasHover = window.matchMedia('(hover: hover)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return hasHover && !coarse && !reduced
  }

  const handleMouseEnter = (index) => {
    if (!canMagnify()) return
    setHoveredIndex(index)
  }

  const getMagnification = (index) => {
    if (hoveredIndex === null || !canMagnify()) {
      return {
        scale: 1,
        translateY: 0,
        zIndex: 1,
        paddingInline: 4,
      }
    }
    const distance = Math.abs(hoveredIndex - index)
    if (distance === 0) {
      return {
        scale: 1.35,
        translateY: -10,
        zIndex: 30,
        paddingInline: 12,
      }
    }
    if (distance === 1) {
      return {
        scale: 1.18,
        translateY: -5,
        zIndex: 20,
        paddingInline: 8,
      }
    }
    if (distance === 2) {
      return {
        scale: 1.08,
        translateY: -2,
        zIndex: 10,
        paddingInline: 6,
      }
    }
    return {
      scale: 1,
      translateY: 0,
      zIndex: 1,
      paddingInline: 4,
    }
  }

  const handleClick = (item, index) => {
    if (item.id === 'all-apps') {
      if (onOpenAllApps) onOpenAllApps()
      return
    }

    const targetKey = item.windowKey || item.id
    const isOpen = Boolean(windowState && windowState[targetKey])
    const isMinimized = Boolean(windowState && windowState[`${targetKey}Minimized`])

    // Trigger subtle bounce when opening an app
    if (!isOpen || isMinimized) {
      setBouncingIndex(index)
      if (bounceTimerRef.current) clearTimeout(bounceTimerRef.current)
      bounceTimerRef.current = setTimeout(() => {
        setBouncingIndex(null)
      }, 480)
    }

    if (!canMagnify()) {
      setHoveredIndex(null)
    }

    if (isOpen && isMinimized) {
      setWindowState((state) => ({
        ...state,
        [`${targetKey}Minimized`]: false,
      }))
      if (bringToFront) bringToFront(targetKey)
    } else if (isOpen) {
      if (bringToFront) bringToFront(targetKey)
    } else {
      setWindowState((state) => ({
        ...state,
        [targetKey]: true,
        [`${targetKey}Minimized`]: false,
        ...(targetKey === 'snake' ? { snakeMaximized: true } : {}),
      }))
      if (bringToFront) bringToFront(targetKey)
    }
  }

  return (
    <footer
      className="dock"
      data-tour="dock"
      onMouseLeave={() => setHoveredIndex(null)}
      onTouchEnd={() => setTimeout(() => setHoveredIndex(null), 150)}
      role="toolbar"
      aria-label="Application Dock"
    >
      {DOCK_APPS.map((item, index) => {
        const { scale, translateY, zIndex, paddingInline } = getMagnification(index)
        const isBouncing = bouncingIndex === index
        const targetKey = item.windowKey || item.id
        const isActive = Boolean(windowState && windowState[targetKey])
        const isDirectHover = hoveredIndex === index && canMagnify()
        const isMobileHidden = !item.mobileDock
        const isMobileOnly = Boolean(item.mobileOnly)

        const transform = `translateY(${translateY}px) scale(${scale})`

        return (
          <div
            key={item.id}
            data-tour={item.id === 'github' ? 'projects' : undefined}
            className={`dock-item ${item.className || ''} ${isActive ? 'active' : ''} ${
              isBouncing ? 'bouncing' : ''
            } ${isMobileHidden ? 'mobile-hidden' : ''} ${isMobileOnly ? 'mobile-only' : ''}`}
            style={{
              zIndex,
              paddingLeft: `${paddingInline}px`,
              paddingRight: `${paddingInline}px`,
            }}
            onMouseEnter={() => handleMouseEnter(index)}
            onClick={() => handleClick(item, index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handleClick(item, index)
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={item.title}
          >
            {/* Single dark pill tooltip with white text, nowrap */}
            {isDirectHover && (
              <div
                className="dock-tooltip"
                style={{
                  transform: `translateX(-50%) translateY(${translateY - 8}px)`,
                }}
              >
                {item.title}
              </div>
            )}

            {/* Unified 52px rounded (14px) icon tile */}
            <div className={`icon ${item.className}`} style={{ transform }}>
              {item.kind === 'mono' && (
                <span
                  className="dock-icon-mask"
                  style={{
                    WebkitMaskImage: `url(${item.icon})`,
                    maskImage: `url(${item.icon})`,
                  }}
                  aria-hidden="true"
                />
              )}
              {item.kind === 'brand-spotify' && (
                <span
                  className="dock-icon-mask brand-spotify"
                  style={{
                    WebkitMaskImage: `url(${item.icon})`,
                    maskImage: `url(${item.icon})`,
                  }}
                  aria-hidden="true"
                />
              )}
              {item.kind === 'snake-mono' && <SnakeIcon />}
              {item.kind === 'brand-img' && (
                <img src={item.icon} alt={item.title} draggable={false} />
              )}
              {item.kind === 'mobile-all-apps' && (
                <i className="ri-apps-2-line dock-all-apps-icon" aria-hidden="true" />
              )}
            </div>

            {/* Open-app indicator dot under tile */}
            <span className={`active-dot ${isActive ? 'visible' : ''}`} aria-hidden="true" />
          </div>
        )
      })}
    </footer>
  )
}

export default Dock
