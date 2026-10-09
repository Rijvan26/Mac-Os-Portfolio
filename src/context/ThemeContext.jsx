import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

const STORAGE_KEY = 'portfolio-theme'

export const ThemeProvider = ({ children }) => {
  // 1. Initialize theme from localStorage (default: 'dark')
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'light' || saved === 'dark' || saved === 'auto') {
        return saved
      }
    } catch (e) {
      console.warn('Unable to read theme from localStorage', e)
    }
    return 'dark'
  })

  // 2. Track system OS color scheme
  const [systemTheme, setSystemTheme] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return 'dark'
  })

  // 3. Listen for OS theme changes in real-time
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e) => {
      setSystemTheme(e.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // 4. Compute effective theme: if 'auto', use OS preference; otherwise use user choice
  const effectiveTheme = theme === 'auto' ? systemTheme : theme

  // 5. Update user preference and persist to localStorage
  const setTheme = (newTheme) => {
    if (newTheme !== 'light' && newTheme !== 'dark' && newTheme !== 'auto') return
    setThemeState(newTheme)
    try {
      localStorage.setItem(STORAGE_KEY, newTheme)
    } catch (e) {
      console.warn('Unable to save theme to localStorage', e)
    }
  }

  // 6. Sync data-theme attribute on document root for CSS variables
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', effectiveTheme)
    root.setAttribute('data-appearance', theme)
    root.style.colorScheme = effectiveTheme
  }, [effectiveTheme, theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, effectiveTheme, systemTheme }}>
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
