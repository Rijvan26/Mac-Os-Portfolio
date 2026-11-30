import React, { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'
import './glitchPortrait.scss'

const SilkImage = () => {
  const { effectiveTheme } = useTheme()
  const isDark = effectiveTheme === 'dark' || effectiveTheme === 'glitch'
  const [darkImgAvailable, setDarkImgAvailable] = useState(false)

  useEffect(() => {
    // Check if separate /wallpapers/silk-dark.jpg is available
    const img = new Image()
    img.onload = () => setDarkImgAvailable(true)
    img.onerror = () => setDarkImgAvailable(false)
    img.src = '/wallpapers/silk-dark.jpg'
  }, [])

  const baseSrc = isDark && darkImgAvailable ? '/wallpapers/silk-dark.jpg' : '/wallpapers/light-waves.jpg'

  return (
    <div
      className="wallpaper-root silk-wallpaper"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        isolation: 'isolate',
        backgroundColor: isDark ? '#04050A' : '#EEF1F7',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <img
        src={baseSrc}
        alt="Dynamic Silk Wallpaper"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          filter: isDark && !darkImgAvailable
            ? 'brightness(0.38) saturate(0.75)'
            : 'none',
          display: 'block',
          transition: 'filter 0.4s ease',
        }}
      />
      {isDark && !darkImgAvailable && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(10, 14, 28, 0.55)',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  )
}

export default SilkImage
