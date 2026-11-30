import React, { useState, useEffect, useRef } from 'react'
import { useWallpaper } from '../context/WallpaperContext'
import { useGlitch } from '../context/GlitchContext'
import { wallpapers } from './index'
import './wallpaperPicker.scss'

const WallpaperPicker = () => {
  const {
    wallpaperId,
    setWallpaperId,
    intensity,
    setIntensity,
    customImage,
    setCustomImage,
    isPickerOpen,
    closePicker
  } = useWallpaper()
  const { glitchSetting, setGlitchIntensity, reducedMotion } = useGlitch()

  const [uploadError, setUploadError] = useState('')
  const fileInputRef = useRef(null)
  const panelRef = useRef(null)

  // Close on Escape key
  useEffect(() => {
    if (!isPickerOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closePicker()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isPickerOpen, closePicker])

  // Clear errors when opened
  useEffect(() => {
    if (isPickerOpen) {
      setUploadError('')
    }
  }, [isPickerOpen])

  if (!isPickerOpen) return null

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    // 2 MB size limit check
    const maxSizeBytes = 2 * 1024 * 1024
    if (file.size > maxSizeBytes) {
      setUploadError('Image exceeds 2 MB limit. Please choose a smaller file.')
      e.target.value = ''
      return
    }

    setUploadError('')
    const reader = new FileReader()
    reader.onload = (event) => {
      const dataUrl = event.target?.result
      if (typeof dataUrl === 'string') {
        setCustomImage(dataUrl)
        setWallpaperId('custom')
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSelectWallpaper = (id) => {
    setWallpaperId(id)
  }

  const handleRemoveCustom = (e) => {
    e.stopPropagation()
    setCustomImage(null)
    if (wallpaperId === 'custom') {
      setWallpaperId('glitch-portrait')
    }
  }

  return (
    <div
      className="wallpaper-picker-backdrop"
      onClick={(e) => {
        if (panelRef.current && !panelRef.current.contains(e.target)) {
          closePicker()
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Change Desktop Wallpaper"
    >
      <div className="wallpaper-picker-panel" ref={panelRef}>
        {/* Header */}
        <div className="picker-header">
          <div className="picker-title-group">
            <span className="picker-badge mono-label">STUDIO</span>
            <h2 className="picker-title">CHANGE WALLPAPER</h2>
          </div>
          <button
            type="button"
            className="picker-close-btn"
            onClick={closePicker}
            aria-label="Close Wallpaper Studio"
          >
            ×
          </button>
        </div>

        {/* Intensity Control */}
        <div className="picker-section intensity-section">
          <div className="section-label-row">
            <span className="mono-label">EFFECT INTENSITY</span>
            <span className="intensity-current mono-label">{intensity}</span>
          </div>
          <div className="intensity-button-group" role="radiogroup" aria-label="Intensity level">
            {['low', 'medium', 'high'].map((level) => (
              <button
                key={level}
                type="button"
                className={`intensity-btn ${intensity === level ? 'active' : ''}`}
                onClick={() => setIntensity(level)}
                role="radio"
                aria-checked={intensity === level}
              >
                {level.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Glitch Policy Setting */}
        <div className="picker-section glitch-intensity-section">
          <div className="section-label-row">
            <span className="mono-label">GLITCH INTENSITY</span>
            <span className="intensity-current mono-label">{glitchSetting}</span>
          </div>
          <div className="intensity-button-group" role="radiogroup" aria-label="Glitch intensity level">
            {['off', 'low', 'full'].map((lvl) => (
              <button
                key={lvl}
                type="button"
                className={`intensity-btn ${glitchSetting === lvl ? 'active' : ''}`}
                onClick={() => setGlitchIntensity(lvl)}
                disabled={reducedMotion}
                role="radio"
                aria-checked={glitchSetting === lvl}
                title={reducedMotion ? 'Disabled by prefers-reduced-motion' : `Set glitch to ${lvl}`}
              >
                {lvl.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Wallpaper Grid */}
        <div className="picker-section">
          <span className="mono-label section-label">THEMES REGISTRY</span>
          <div className="wallpaper-thumbnails-grid">
            {wallpapers.map((wp) => {
              const isSelected = wallpaperId === wp.id

              return (
                <div
                  key={wp.id}
                  className={`wallpaper-thumb-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSelectWallpaper(wp.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleSelectWallpaper(wp.id)
                    }
                  }}
                  title={wp.description}
                >
                  <div className="thumb-preview">
                    {wp.thumbnail ? (
                      <img src={wp.thumbnail} alt={wp.name} className="thumb-img" />
                    ) : (
                      <div className="thumb-abstract-placeholder">
                        <i className="ri-sparkling-line" />
                      </div>
                    )}
                    {isSelected && (
                      <div className="thumb-active-pill">
                        <span className="dot" />
                        <span>ACTIVE</span>
                      </div>
                    )}
                  </div>
                  <div className="thumb-meta">
                    <span className="thumb-name">{wp.name}</span>
                  </div>
                </div>
              )
            })}

            {/* Custom Image Card if exists */}
            {customImage && (
              <div
                className={`wallpaper-thumb-card ${wallpaperId === 'custom' ? 'selected' : ''}`}
                onClick={() => handleSelectWallpaper('custom')}
                role="button"
                tabIndex={0}
              >
                <div className="thumb-preview">
                  <img src={customImage} alt="User Uploaded Wallpaper" className="thumb-img" />
                  <button
                    type="button"
                    className="remove-custom-btn"
                    onClick={handleRemoveCustom}
                    title="Remove custom wallpaper"
                  >
                    ×
                  </button>
                  {wallpaperId === 'custom' && (
                    <div className="thumb-active-pill">
                      <span className="dot" />
                      <span>ACTIVE</span>
                    </div>
                  )}
                </div>
                <div className="thumb-meta">
                  <span className="thumb-name">Custom Upload</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Upload Custom Wallpaper */}
        <div className="picker-section upload-section">
          <div className="upload-header">
            <span className="mono-label">USE MY OWN IMAGE</span>
            <span className="upload-limit-note">MAX 2 MB</span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleFileUpload}
          />

          <button
            type="button"
            className="custom-upload-trigger-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <i className="ri-upload-cloud-line" />
            <span>SELECT IMAGE FILE...</span>
          </button>

          {uploadError && (
            <div className="upload-error-msg mono-label" role="alert">
              ⚠ {uploadError}
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="picker-footer">
          <span className="mono-label helper-note">PRESS ESC TO CLOSE · ISOLATED WALLPAPER LAYER</span>
        </div>
      </div>
    </div>
  )
}

export default WallpaperPicker
