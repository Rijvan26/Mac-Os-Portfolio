import React from 'react'

/**
 * ImageWallpaper
 * Standard image wallpaper component meeting swappable wallpaper architecture:
 * { paused, reducedMotion, intensity }
 * Renders ONE root element: position fixed; inset 0; z-index: 0; isolation isolate;
 * background #04050a; overflow hidden; pointer-events none.
 */
const ImageWallpaper = ({ src, name, paused, reducedMotion, intensity = 'medium' }) => {
  const getFilter = () => {
    if (intensity === 'low') return 'brightness(0.92)'
    if (intensity === 'high') return 'brightness(1.08) contrast(1.06)'
    return 'none'
  }

  return (
    <div
      className="wallpaper-root image-wallpaper-root"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        isolation: 'isolate',
        background: '#04050a',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <img
        src={src}
        alt={name || 'Desktop Wallpaper'}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          display: 'block',
          filter: getFilter(),
          transition: 'filter 0.3s ease',
        }}
        loading="eager"
      />
    </div>
  )
}

export default ImageWallpaper
