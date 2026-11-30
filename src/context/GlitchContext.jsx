import React, { createContext, useContext, useState, useEffect, useMemo } from 'react'
import { useTheme } from './ThemeContext'

const GlitchContext = createContext()

const STORAGE_KEY = 'portfolio.glitch'

export const GlitchProvider = ({ children }) => {
  const { effectiveTheme } = useTheme()

  // 1. Stored setting: 'off' | 'low' | 'full', default 'full'
  const [glitchSetting, setGlitchSettingState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'off' || saved === 'low' || saved === 'full') {
        return saved
      }
    } catch (e) {
      console.warn('Unable to read glitch setting from localStorage', e)
    }
    return 'full'
  })

  // 2. Reduced motion detection (force 'off' when prefers-reduced-motion is set)
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // 3. Setter persisting to localStorage
  const setGlitchIntensity = (newVal) => {
    if (newVal !== 'off' && newVal !== 'low' && newVal !== 'full') return
    setGlitchSettingState(newVal)
    try {
      localStorage.setItem(STORAGE_KEY, newVal)
    } catch (e) {
      console.warn('Unable to save glitch setting to localStorage', e)
    }
  }

  // 4. Effective Glitch intensity
  // Glitch effects exist ONLY in the glitch theme.
  // In dark and light themes, or when prefers-reduced-motion is true, effectiveGlitch is 'off'.
  const effectiveGlitch = useMemo(() => {
    if (effectiveTheme !== 'glitch') return 'off'
    if (reducedMotion) return 'off'
    return glitchSetting
  }, [effectiveTheme, reducedMotion, glitchSetting])

  const isGlitchActive = effectiveGlitch !== 'off'

  const glitchScale = useMemo(() => {
    if (effectiveGlitch === 'full') return 1.0
    if (effectiveGlitch === 'low') return 0.5
    return 0
  }, [effectiveGlitch])

  // 5. Sync root attributes so CSS can scope animations cleanly
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-glitch-intensity', effectiveGlitch)
    root.setAttribute('data-glitch-setting', glitchSetting)
  }, [effectiveGlitch, glitchSetting])

  const value = {
    glitchSetting,
    setGlitchIntensity,
    effectiveGlitch,
    isGlitchActive,
    glitchScale,
    reducedMotion
  }

  return (
    <GlitchContext.Provider value={value}>
      {children}
    </GlitchContext.Provider>
  )
}

export const useGlitch = () => {
  const ctx = useContext(GlitchContext)
  if (!ctx) {
    return {
      glitchSetting: 'low',
      setGlitchIntensity: () => {},
      effectiveGlitch: 'off',
      isGlitchActive: false,
      glitchScale: 0,
      reducedMotion: false
    }
  }
  return ctx
}

export default GlitchContext
