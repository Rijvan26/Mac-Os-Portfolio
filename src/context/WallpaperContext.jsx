import React, { createContext, useContext, useState, useEffect } from 'react'
import { WALLPAPERS, DEFAULT_WALLPAPER_ID } from '../config/wallpapers'

const WallpaperContext = createContext()

const STORAGE_KEY = 'portfolio-wallpaper'

export const WallpaperProvider = ({ children }) => {
  const [wallpaperId, setWallpaperId] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved && WALLPAPERS.some(w => w.id === saved)) {
        return saved
      }
    } catch (e) {
      console.warn('Unable to read wallpaper preference from localStorage', e)
    }
    return DEFAULT_WALLPAPER_ID
  })

  const wallpaper = WALLPAPERS.find(w => w.id === wallpaperId) || WALLPAPERS[0]

  const setWallpaper = (newId) => {
    if (!WALLPAPERS.some(w => w.id === newId)) return
    setWallpaperId(newId)
    try {
      localStorage.setItem(STORAGE_KEY, newId)
    } catch (e) {
      console.warn('Unable to save wallpaper preference to localStorage', e)
    }
  }

  return (
    <WallpaperContext.Provider value={{ wallpaper, setWallpaper, wallpapers: WALLPAPERS }}>
      {children}
    </WallpaperContext.Provider>
  )
}

export const useWallpaper = () => {
  const context = useContext(WallpaperContext)
  if (!context) {
    throw new Error('useWallpaper must be used within a WallpaperProvider')
  }
  return context
}

export default WallpaperContext
