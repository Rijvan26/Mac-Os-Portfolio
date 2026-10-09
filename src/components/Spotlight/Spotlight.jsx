import React, { useState, useEffect, useRef } from 'react'
import { SPOTLIGHT_ITEMS } from '../../config/spotlightItems'
import './spotlight.scss'

const DEFAULT_SUGGESTIONS = ['projects', 'resume', 'about', 'browser', 'terminal', 'settings', 'contact']

const Spotlight = ({ isOpen, onClose, openApp }) => {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)

  const previousFocusRef = useRef(null)

  // Focus input automatically whenever Spotlight opens, restore previous focus on close
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => {
        inputRef.current?.focus()
      }, 50)
    }
  }, [isOpen])

  // Filter items based on user query
  const filteredItems = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      return SPOTLIGHT_ITEMS.filter(item => DEFAULT_SUGGESTIONS.includes(item.id))
    }

    const scoreItem = (item) => {
      const title = item.title.toLowerCase()
      const keywords = item.keywords.map(k => k.toLowerCase())
      const subtitle = item.subtitle.toLowerCase()

      if (title === q) return 100
      if (keywords.includes(q)) return 95
      if (title.startsWith(q)) return 90
      if (keywords.some(k => k.startsWith(q))) return 80
      if (title.includes(q)) return 70
      if (keywords.some(k => k.includes(q))) return 60
      if (subtitle.includes(q)) return 50
      return 0
    }

    return SPOTLIGHT_ITEMS
      .map(item => ({ item, score: scoreItem(item) }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .map(({ item }) => item)
  }, [query])

  // Reset selected index when filtered results change
  useEffect(() => {
    setSelectedIndex(0)
  }, [filteredItems])

  // Scroll active item into view
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.children[selectedIndex]
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [selectedIndex])

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (filteredItems.length > 0) {
        setSelectedIndex(prev => (prev + 1) % filteredItems.length)
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (filteredItems.length > 0) {
        setSelectedIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length)
      }
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (filteredItems[selectedIndex]) {
        executeItem(filteredItems[selectedIndex])
      }
    } else if (e.key === 'Escape') {
      e.preventDefault()
      handleClose()
    }
  }

  const handleClose = () => {
    onClose()
    if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
      previousFocusRef.current.focus()
    }
  }

  const executeItem = (item) => {
    item.action(openApp)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div 
      className="spotlight-backdrop" 
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Spotlight Search"
    >
      <div 
        className="spotlight-panel" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="spotlight-search-bar">
          <i className="ri-search-line search-icon"></i>
          <input
            ref={inputRef}
            type="text"
            className="spotlight-input"
            placeholder="Spotlight Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            spellCheck="false"
          />
          <div className="spotlight-esc-badge" onClick={handleClose} title="Close Spotlight">
            <span>esc</span>
          </div>
        </div>

        {/* Search Results List */}
        {filteredItems.length > 0 ? (
          <div className="spotlight-results" ref={listRef} role="listbox">
            {filteredItems.map((item, index) => {
              const isSelected = selectedIndex === index

              return (
                <div
                  key={item.id}
                  className={`spotlight-item ${isSelected ? 'selected' : ''}`}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setSelectedIndex(index)}
                  onClick={() => executeItem(item)}
                >
                  <div 
                    className="item-icon-box"
                    style={{ background: item.iconBg }}
                  >
                    {item.iconType === 'img' ? (
                      <img src={item.icon} alt="" draggable={false} />
                    ) : (
                      <i className={item.icon}></i>
                    )}
                  </div>

                  <div className="item-text">
                    <span className="item-title">{item.title}</span>
                    <span className="item-subtitle">{item.subtitle}</span>
                  </div>

                  <div className="item-meta">
                    <span className="item-category">{item.category}</span>
                    {isSelected && (
                      <i className="ri-corner-down-left-line enter-hint" title="Press Enter to launch"></i>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          /* Empty / No Results State */
          <div className="spotlight-no-results">
            <i className="ri-search-eye-line empty-icon"></i>
            <h4>No results found for &ldquo;{query}&rdquo;</h4>
            <p>Try searching for one of these:</p>
            <div className="suggestion-chips">
              {['Projects', 'Resume', 'About', 'Browser', 'Terminal', 'Settings'].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className="chip-btn"
                  onClick={() => setQuery(chip.toLowerCase())}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Footer shortcuts hint */}
        <div className="spotlight-footer">
          <div className="footer-keys">
            <span><kbd>&uarr;</kbd><kbd>&darr;</kbd> Navigate</span>
            <span><kbd>&crarr;</kbd> Open</span>
            <span><kbd>esc</kbd> Close</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Spotlight
