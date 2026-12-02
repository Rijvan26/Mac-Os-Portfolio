import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

const STORAGE_KEY = 'portfolio.theme'
const LEGACY_STORAGE_KEY = 'portfolio-theme'
const THEME_STYLE_KEY = 'portfolio-theme-style' // 'classic' | 'glitch'

export const ThemeProvider = ({ children }) => {
  // 1. Initialize theme: 'glitch' (default), 'dark', 'light'
  // On first visit ALWAYS use "glitch" (do NOT follow prefers-color-scheme).
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY)
      if (saved === 'glitch' || saved === 'dark' || saved === 'light') {
        return saved
      }
    } catch (e) {
      console.warn('Unable to read theme from localStorage', e)
    }
    return 'glitch'
  })

  const [themeStyle, setThemeStyleState] = useState(() => {
    return theme === 'glitch' ? 'glitch' : 'classic'
  })

  const setTheme = (newTheme) => {
    if (newTheme !== 'glitch' && newTheme !== 'dark' && newTheme !== 'light') return
    setThemeState(newTheme)
    setThemeStyleState(newTheme === 'glitch' ? 'glitch' : 'classic')
    try {
      localStorage.setItem(STORAGE_KEY, newTheme)
      localStorage.setItem(LEGACY_STORAGE_KEY, newTheme)
    } catch (e) {
      console.warn('Unable to save theme to localStorage', e)
    }
  }

  const setThemeStyle = (newStyle) => {
    if (newStyle === 'glitch') {
      setTheme('glitch')
    } else if (newStyle === 'classic' && theme === 'glitch') {
      setTheme('dark')
    }
  }

  const effectiveTheme = theme // 'glitch' | 'dark' | 'light'

  // 2. Sync root attributes for CSS variables and meta theme-color
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', effectiveTheme)
    root.setAttribute('data-appearance', effectiveTheme === 'light' ? 'light' : 'dark')
    root.setAttribute('data-theme-style', effectiveTheme === 'glitch' ? 'glitch' : 'classic')

    const isLightMode = effectiveTheme === 'light'
    root.style.colorScheme = isLightMode ? 'light' : 'dark'

    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        isLightMode ? '#EEF1F7' : effectiveTheme === 'glitch' ? '#030705' : '#04050A'
      )
    }

    // Enable smooth 200ms transitions only after initial render
    const timer = setTimeout(() => {
      root.classList.add('theme-transition')
    }, 100)

    return () => clearTimeout(timer)
  }, [effectiveTheme])

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        effectiveTheme,
        isLight: effectiveTheme === 'light',
        isGlitch: effectiveTheme === 'glitch',
        themeStyle,
        setThemeStyle,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export default ThemeContext
