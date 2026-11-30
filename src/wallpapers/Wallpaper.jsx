import React from 'react'
import { useWallpaper } from '../context/WallpaperContext'
import { wallpapers } from './index'
import CustomImage from './CustomImage'

const Wallpaper = ({ paused = false }) => {
  const { wallpaperId, intensity, customImage } = useWallpaper()

  const reducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (wallpaperId === 'custom' && customImage) {
    return (
      <CustomImage
        customImage={customImage}
        paused={paused}
        reducedMotion={reducedMotion}
        intensity={intensity}
      />
    )
  }

  const activeEntry = wallpapers.find(w => w.id === wallpaperId) || wallpapers[0]
  const ActiveComponent = activeEntry?.Component || wallpapers[0].Component

  return (
    <ActiveComponent
      src={activeEntry?.src}
      name={activeEntry?.name}
      paused={paused}
      reducedMotion={reducedMotion}
      intensity={intensity}
    />
  )
}

export default Wallpaper
