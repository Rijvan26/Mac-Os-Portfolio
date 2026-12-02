import React, { createContext, useContext, useState, useEffect } from 'react'
import { wallpapers, DEFAULT_WALLPAPER_ID, DEFAULT_INTENSITY } from '../wallpapers/index'
import { useTheme } from './ThemeContext'

const WallpaperContext = createContext()

const STORAGE_KEY = 'portfolio.wallpaper'

export const WallpaperProvider = ({ children }) => {
  const { themeStyle, setThemeStyle, effectiveTheme } = useTheme()

  // Read persisted preferences from localStorage ('portfolio.wallpaper')
  const [wallpaperState, setWallpaperState] = useState(() => {
    try {
      const savedRaw = localStorage.getItem(STORAGE_KEY)
      if (savedRaw) {
        // Try parsing JSON format { id, intensity, customImage }
        try {
          const parsed = JSON.parse(savedRaw)
          if (parsed && typeof parsed === 'object') {
            const parsedId = parsed.id === 'nature-peaks' ? DEFAULT_WALLPAPER_ID : parsed.id
            return {
              id: parsedId || DEFAULT_WALLPAPER_ID,
              intensity: parsed.intensity || DEFAULT_INTENSITY,
              customImage: parsed.customImage || null,
            }
          }
        } catch {
          // If saved as raw string id (legacy)
          const legacyId = savedRaw === 'nature-peaks' ? DEFAULT_WALLPAPER_ID : savedRaw
          return {
            id: legacyId,
            intensity: DEFAULT_INTENSITY,
            customImage: null,
          }
        }
      }
    } catch (e) {
      console.warn('Unable to read wallpaper preference from localStorage', e)
    }

    return {
      id: DEFAULT_WALLPAPER_ID,
      intensity: DEFAULT_INTENSITY,
      customImage: null,
    }
  })

  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const [prevThemeSync, setPrevThemeSync] = useState(`${themeStyle}:${effectiveTheme}`)

  // Synchronize matching wallpaper during render when themeStyle/effectiveTheme changes
  const syncKey = `${themeStyle}:${effectiveTheme}`
  if (prevThemeSync !== syncKey) {
    setPrevThemeSync(syncKey)
    if (themeStyle === 'classic') {
      if (wallpaperState.id === 'glitch-portrait' || wallpaperState.id === 'glitch-void') {
        const nextId = effectiveTheme === 'light' ? 'light-waves' : 'dark-obsidian'
        setWallpaperState(prev => ({ ...prev, id: nextId }))
      }
    } else if (themeStyle === 'glitch') {
      if (wallpaperState.id !== 'glitch-portrait' && wallpaperState.id !== 'glitch-void' && wallpaperState.id !== 'custom') {
        setWallpaperState(prev => ({ ...prev, id: 'glitch-portrait' }))
      }
    }
  }

  // Persist state to localStorage on changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wallpaperState))
    } catch (e) {
      console.warn('Unable to persist wallpaper preference to localStorage', e)
    }
  }, [wallpaperState])

  const setWallpaperId = (newId) => {
    setWallpaperState(prev => ({
      ...prev,
      id: newId
    }))

    // Synchronize overall theme with the selected wallpaper
    const targetWp = wallpapers.find(w => w.id === newId)
    if (targetWp?.themeStyle) {
      setThemeStyle(targetWp.themeStyle)
    } else if (newId === 'glitch-portrait' || newId === 'glitch-void') {
      setThemeStyle('glitch')
    } else {
      setThemeStyle('classic')
    }
  }

  const setIntensity = (newIntensity) => {
    if (!['low', 'medium', 'high'].includes(newIntensity)) return
    setWallpaperState(prev => ({
      ...prev,
      intensity: newIntensity
    }))
  }

  const setCustomImage = (dataUrl) => {
    setWallpaperState(prev => ({
      ...prev,
      customImage: dataUrl
    }))
  }

  const openPicker = () => setIsPickerOpen(true)
  const closePicker = () => setIsPickerOpen(false)

  // Current wallpaper object for backwards compatibility
  const activeWallpaper = wallpapers.find(w => w.id === wallpaperState.id) || wallpapers[0]

  return (
    <WallpaperContext.Provider
      value={{
        wallpaperId: wallpaperState.id,
        intensity: wallpaperState.intensity,
        customImage: wallpaperState.customImage,
        setWallpaperId,
        setIntensity,
        setCustomImage,
        // Compatibility with existing code
        wallpaper: activeWallpaper,
        setWallpaper: setWallpaperId,
        wallpapers,
        // Wallpaper picker modal
        isPickerOpen,
        openPicker,
        closePicker
      }}
    >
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
