import React from 'react'

const BrowserExternalPage = ({ url, title, description, onGoBack, onNavigate }) => {
  let hostname = ''
  try {
    hostname = new URL(url).hostname
  } catch (e) {
    hostname = url
  }

  const handleOpenExternal = () => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="browser-page browser-external-page" role="document">
      <div className="external-interstitial-card">
        {/* Globe / External Destination Icon */}
        <div className="external-icon-wrap" aria-hidden="true">
          <i className="ri-global-line" />
        </div>

        <span className="external-security-tag">
          <i className="ri-shield-check-line" aria-hidden="true" />
          <span>External Resource</span>
        </span>

        <h1 className="external-page-title">{title || hostname || 'External Website'}</h1>
        <p className="external-page-url">{url}</p>

        <p className="external-security-notice">
          {description || 'This destination is hosted outside the portfolio desktop sandbox. In accordance with web security and CORS policies, external sites launch safely in a new browser window.'}
        </p>

        {/* Action Buttons */}
        <div className="external-actions-row">
          <button
            type="button"
            className="external-action-btn primary"
            onClick={handleOpenExternal}
            title={`Open ${url} in a new browser tab`}
          >
            <i className="ri-external-link-line" aria-hidden="true" />
            <span>Open external site</span>
          </button>

          <button
            type="button"
            className="external-action-btn secondary"
            onClick={onGoBack}
            title="Return to previous page in browser history"
          >
            <i className="ri-arrow-left-line" aria-hidden="true" />
            <span>Go Back</span>
          </button>

          <button
            type="button"
            className="external-action-btn tertiary"
            onClick={() => onNavigate('portfolio://home')}
            title="Return to Safari Start Page"
          >
            <i className="ri-home-4-line" aria-hidden="true" />
            <span>Home</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default BrowserExternalPage
