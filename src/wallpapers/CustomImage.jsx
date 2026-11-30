import React from 'react'
import './glitchPortrait.scss'

const CustomImage = ({ customImage }) => {
  return (
    <div
      className="wallpaper-root custom-image-wallpaper"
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
      {customImage && (
        <img
          src={customImage}
          alt="Custom User Wallpaper"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(4, 5, 10, 0.35)',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}

export default CustomImage
