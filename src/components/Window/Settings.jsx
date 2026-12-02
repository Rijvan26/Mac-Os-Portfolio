import React from 'react'
import Macwindow from './Macwindow'
import { useTheme } from '../../context/ThemeContext'
import { useWallpaper } from '../../context/WallpaperContext'
import './settings.scss'

const APPEARANCE_OPTIONS = [
  {
    id: 'light',
    title: 'Light',
    description: 'Clean light appearance with bright surfaces',
  },
  {
    id: 'dark',
    title: 'Dark',
    description: 'Sleek dark appearance with deep charcoal surfaces',
  },
  {
    id: 'auto',
    title: 'Auto',
    description: 'Automatically adapts to system OS light/dark schedule',
  },
]

const Settings = ({ windowName, setWindowState, toggleMaximize, isMaximized, ...rest }) => {
  const { theme, setTheme, effectiveTheme, systemTheme, themeStyle, setThemeStyle } = useTheme()
  const { wallpaper, setWallpaper, wallpapers, openPicker } = useWallpaper()

  const handleThemeKeyDown = (e, optionId) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      setTheme(optionId)
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      const currentIndex = APPEARANCE_OPTIONS.findIndex(o => o.id === theme)
      const nextIndex = (currentIndex + 1) % APPEARANCE_OPTIONS.length
      setTheme(APPEARANCE_OPTIONS[nextIndex].id)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      const currentIndex = APPEARANCE_OPTIONS.findIndex(o => o.id === theme)
      const prevIndex = (currentIndex - 1 + APPEARANCE_OPTIONS.length) % APPEARANCE_OPTIONS.length
      setTheme(APPEARANCE_OPTIONS[prevIndex].id)
    }
  }

  const handleWallpaperKeyDown = (e, wpId) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      setWallpaper(wpId)
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      const currentIndex = wallpapers.findIndex(w => w.id === wallpaper.id)
      const nextIndex = (currentIndex + 1) % wallpapers.length
      setWallpaper(wallpapers[nextIndex].id)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      const currentIndex = wallpapers.findIndex(w => w.id === wallpaper.id)
      const prevIndex = (currentIndex - 1 + wallpapers.length) % wallpapers.length
      setWallpaper(wallpapers[prevIndex].id)
    }
  }

  return (
    <Macwindow 
      windowName={windowName} 
      setWindowState={setWindowState} 
      toggleMaximize={toggleMaximize} 
      isMaximized={isMaximized}
      width="46rem"
      height="34rem"
      {...rest}
    >
      <div className="settings-window">
        <div className="settings-sidebar">
          <div className="sidebar-header">
            <h2>Settings</h2>
          </div>
          <div className="sidebar-item active">
            <i className="ri-contrast-2-line"></i>
            <span>Appearance</span>
          </div>
        </div>

        <div className="settings-content">
          {/* Section 1: Appearance / Theme */}
          <div className="settings-section">
            <div className="settings-header">
              <h3>Appearance</h3>
              <p>Customize the look of buttons, menus, windows, and dock.</p>
            </div>

            {effectiveTheme !== 'glitch' && (
              <div 
                className="appearance-grid" 
                role="radiogroup" 
                aria-label="Theme selection"
              >
                {APPEARANCE_OPTIONS.map((option) => {
                  const isSelected = theme === option.id

                  return (
                    <div
                      key={option.id}
                      className={`appearance-card ${option.id} ${isSelected ? 'selected' : ''}`}
                      role="radio"
                      aria-checked={isSelected}
                      tabIndex={0}
                      onClick={() => setTheme(option.id)}
                      onKeyDown={(e) => handleThemeKeyDown(e, option.id)}
                    >
                      <div className="preview-container">
                        <div className="preview-window">
                          <div className="preview-titlebar">
                            <span className="dot red" />
                            <span className="dot yellow" />
                            <span className="dot green" />
                          </div>
                          <div className="preview-body">
                            <div className="preview-sidebar" />
                            <div className="preview-main">
                              <div className="preview-line" />
                              <div className="preview-line short" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="card-footer">
                        <span className="radio-circle">
                          {isSelected ? '●' : '○'}
                        </span>
                        <span className="card-title">{option.title}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            <div className="appearance-status">
              <i className="ri-information-line"></i>
              <span>
                Active mode: <strong>{effectiveTheme === 'glitch' ? 'Glitch' : effectiveTheme === 'dark' ? 'Dark' : 'Light'}</strong>
                {theme === 'auto' && ` (matching system: ${systemTheme})`}
                {' · '}
                Style: <strong>{themeStyle === 'glitch' ? 'Glitch Reality' : 'Classic macOS'}</strong>
              </span>
            </div>

            {/* Theme Style Switcher */}
            <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>THEME STYLE:</span>
              <button
                type="button"
                onClick={() => setThemeStyle('glitch')}
                style={{
                  padding: '4px 10px',
                  borderRadius: '4px',
                  border: themeStyle === 'glitch' ? '1px solid var(--cyan, #27e1ff)' : '1px solid rgba(255,255,255,0.15)',
                  background: themeStyle === 'glitch' ? 'rgba(39,225,255,0.18)' : 'transparent',
                  color: 'inherit',
                  cursor: 'pointer',
                  fontSize: '11px',
                  fontFamily: 'inherit',
                  fontWeight: 600,
                }}
              >
                Glitch Reality
              </button>
              <button
                type="button"
                onClick={() => setThemeStyle('classic')}
                style={{
                  padding: '4px 10px',
                  borderRadius: '4px',
                  border: themeStyle === 'classic' ? '1px solid var(--accent, #0a84ff)' : '1px solid rgba(255,255,255,0.15)',
                  background: themeStyle === 'classic' ? 'rgba(10,132,255,0.22)' : 'transparent',
                  color: 'inherit',
                  cursor: 'pointer',
                  fontSize: '11px',
                  fontFamily: 'inherit',
                  fontWeight: 600,
                }}
              >
                Classic macOS
              </button>
            </div>
          </div>

          <div className="settings-divider" />

          {/* Section 2: Wallpaper Selection */}
          <div className="settings-section">
            <div className="settings-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3>Wallpaper</h3>
                <p>Choose a desktop background for your Mac.</p>
              </div>
              <button
                type="button"
                className="glitch-btn cyan"
                onClick={openPicker}
                style={{ padding: '6px 12px', fontSize: '10px' }}
              >
                STUDIO / CHANGE...
              </button>
            </div>

            <div 
              className="wallpapers-grid" 
              role="radiogroup" 
              aria-label="Wallpaper selection"
            >
              {wallpapers.map((wp) => {
                const isSelected = wallpaper.id === wp.id
                const thumbSrc = wp.thumbnail || wp.src

                return (
                  <div
                    key={wp.id}
                    className={`wallpaper-card ${isSelected ? 'selected' : ''}`}
                    role="radio"
                    aria-checked={isSelected}
                    tabIndex={0}
                    onClick={() => setWallpaper(wp.id)}
                    onKeyDown={(e) => handleWallpaperKeyDown(e, wp.id)}
                    title={wp.description}
                  >
                    <div className="wallpaper-thumb-wrapper">
                      <img 
                        src={thumbSrc} 
                        alt={wp.name} 
                        className="wallpaper-thumb" 
                        loading="lazy" 
                      />
                      <div className="wallpaper-glass-highlight" />
                      
                      {isSelected && (
                        <div className="wallpaper-check-badge" aria-label="Selected">
                          <i className="ri-check-line"></i>
                        </div>
                      )}

                      {wp.type === 'interactive' && (
                        <div className="wallpaper-dynamic-pill" title="Interactive 3D WebGL Wallpaper">
                          <i className="ri-sparkling-fill"></i>
                          <span>WebGL</span>
                        </div>
                      )}
                    </div>

                    <div className="wallpaper-info">
                      <span className="wallpaper-name">{wp.name}</span>
                      <span className="wallpaper-category">{wp.category}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </Macwindow>
  )
}

export default Settings
