import React, { useState, useEffect, useRef } from 'react'

const BrowserToolbar = ({
  currentRoute,
  onNavigate,
  canGoBack,
  canGoForward,
  onGoBack,
  onGoForward,
  onReload,
  isLoading,
}) => {
  const [inputValue, setInputValue] = useState(currentRoute)
  const [isFocused, setIsFocused] = useState(false)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)

  // Keep input synchronized with route when route changes outside input
  useEffect(() => {
    setInputValue(currentRoute)
  }, [currentRoute])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputValue.trim()) {
      onNavigate(inputValue.trim())
      inputRef.current?.blur()
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setInputValue(currentRoute)
      inputRef.current?.blur()
    }
  }

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentRoute).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      })
    }
  }

  const isExternal = currentRoute.startsWith('http://') || currentRoute.startsWith('https://')

  return (
    <header className="safari-toolbar" role="toolbar" aria-label="Safari Navigation Toolbar">
      {/* Navigation History Controls */}
      <div className="toolbar-nav-group" role="group" aria-label="History Navigation">
        <button
          type="button"
          className="toolbar-btn nav-back-btn"
          onClick={onGoBack}
          disabled={!canGoBack}
          aria-label="Back"
          title="Click to go back"
        >
          <i className="ri-arrow-left-s-line" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="toolbar-btn nav-forward-btn"
          onClick={onGoForward}
          disabled={!canGoForward}
          aria-label="Forward"
          title="Click to go forward"
        >
          <i className="ri-arrow-right-s-line" aria-hidden="true" />
        </button>

        <button
          type="button"
          className={`toolbar-btn nav-reload-btn ${isLoading ? 'is-loading' : ''}`}
          onClick={onReload}
          aria-label="Reload current page"
          title="Reload"
        >
          <i className={isLoading ? 'ri-loader-4-line spinner' : 'ri-refresh-line'} aria-hidden="true" />
        </button>
      </div>

      {/* Address & Search Bar */}
      <form className={`toolbar-address-form ${isFocused ? 'focused' : ''}`} onSubmit={handleSubmit}>
        <div className="address-bar-inner">
          <span className="address-security-icon" aria-hidden="true">
            {isExternal ? (
              <i className="ri-global-line text-blue" title="External Web Address" />
            ) : (
              <i className="ri-lock-fill text-green" title="Secure Portfolio Sandbox" />
            )}
          </span>

          <input
            ref={inputRef}
            type="text"
            className="address-input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onFocus={() => {
              setIsFocused(true)
              inputRef.current?.select()
            }}
            onBlur={() => setIsFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder="Search or enter portfolio route (e.g. portfolio://projects)"
            aria-label="Smart Address and Search Field"
            spellCheck="false"
            autoComplete="off"
          />

          {inputValue !== currentRoute && (
            <button
              type="button"
              className="address-clear-btn"
              onClick={() => {
                setInputValue('')
                inputRef.current?.focus()
              }}
              aria-label="Clear address"
            >
              <i className="ri-close-circle-fill" aria-hidden="true" />
            </button>
          )}
        </div>
      </form>

      {/* Actions Group (Share / Copy Link) */}
      <div className="toolbar-action-group">
        <button
          type="button"
          className="toolbar-btn share-btn"
          onClick={handleShare}
          title={copied ? "URL Copied to clipboard!" : "Copy Route to Clipboard"}
          aria-label="Share or Copy URL"
        >
          {copied ? (
            <i className="ri-check-line text-green" aria-hidden="true" />
          ) : (
            <i className="ri-share-line" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  )
}

export default BrowserToolbar
