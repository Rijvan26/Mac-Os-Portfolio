import React from 'react'
import './glitchPortrait.scss'

/**
 * SilkImage
 * Renders the natural silk waves wallpaper cleanly without altering image brightness
 * or adding dark overlays when Dark/Light UI theme changes.
 */
const SilkImage = () => {
  return (
    <div
      className="wallpaper-root silk-wallpaper"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        isolation: 'isolate',
        backgroundColor: 'var(--bg)',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <img
        src="/wallpapers/light-waves.jpg"
        alt="Dynamic Silk Wallpaper"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          display: 'block',
        }}
      />
    </div>
  )
}

export default SilkImage
