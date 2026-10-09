import React from 'react'

const BrowserErrorPage = ({ query, onNavigate }) => {
  const suggestions = [
    { label: 'Home', route: 'portfolio://home', icon: 'ri-home-4-line' },
    { label: 'Projects', route: 'portfolio://projects', icon: 'ri-folder-line' },
    { label: 'About', route: 'portfolio://about', icon: 'ri-user-line' },
    { label: 'Skills', route: 'portfolio://skills', icon: 'ri-code-s-slash-line' },
    { label: 'Resume', route: 'portfolio://resume', icon: 'ri-file-text-line' },
    { label: 'Contact', route: 'portfolio://contact', icon: 'ri-send-plane-2-line' },
  ]

  return (
    <div className="browser-page browser-error-page" role="document">
      <div className="error-state-card">
        <div className="error-icon-wrap" aria-hidden="true">
          <i className="ri-compass-discover-line" />
        </div>

        <h1 className="error-title">Destination Not Found</h1>
        <p className="error-description">
          {query ? (
            <>The address <code className="error-query-pill">{query}</code> does not match any internal portfolio destinations.</>
          ) : (
            <>This destination does not exist in this portfolio.</>
          )}
        </p>

        <div className="error-suggestions-box">
          <span className="suggestions-label">Try navigating to a valid destination:</span>
          <div className="suggestions-list" role="list">
            {suggestions.map((s) => (
              <button
                key={s.route}
                type="button"
                className="suggestion-pill"
                onClick={() => onNavigate(s.route)}
                role="listitem"
              >
                <i className={s.icon} aria-hidden="true" />
                <span>{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="error-action-row">
          <button
            type="button"
            className="error-home-btn"
            onClick={() => onNavigate('portfolio://home')}
          >
            <i className="ri-home-4-line" aria-hidden="true" />
            <span>Return to Safari Home</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default BrowserErrorPage
