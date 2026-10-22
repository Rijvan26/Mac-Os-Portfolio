import React, { useState } from 'react'
import { PROFILE } from '../About/profileData'

const BrowserContactPage = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (PROFILE.email && navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      })
    }
  }

  return (
    <div className="browser-page browser-contact-page" role="document">
      {/* Page Header */}
      <header className="page-header">
        <div className="header-breadcrumbs">
          <button type="button" onClick={() => onNavigate('portfolio://home')} className="crumb-btn">
            Home
          </button>
          <span className="crumb-sep">/</span>
          <span className="crumb-current">Contact</span>
        </div>
        <div className="header-main-row">
          <div>
            <h1 className="page-title">Get in Touch</h1>
            <p className="page-subtitle">Available for full-stack engineering roles, systems architecture, and consulting.</p>
          </div>
        </div>
      </header>

      {/* Main Contact Card */}
      <div className="contact-browser-card">
        <div className="contact-status-row">
          <span className="live-dot" />
          <span className="status-label">Currently {PROFILE.status} ({PROFILE.location})</span>
        </div>

        <h2 className="contact-lead-text">
          Let's collaborate on high-performance web applications and scalable backends.
        </h2>

        {/* Contact Methods List */}
        <div className="contact-methods-grid">
          {/* Email */}
          <div className="contact-box email-box">
            <div className="box-top">
              <div className="box-icon email"><i className="ri-mail-line" /></div>
              <div>
                <h3 className="box-title">Email Address</h3>
                <span className="box-val">{PROFILE.email}</span>
              </div>
            </div>
            <div className="box-actions">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=Project%20Inquiry`}
                target="_blank"
                rel="noopener noreferrer"
                className="box-btn primary"
              >
                <span>Compose via Gmail</span>
                <i className="ri-arrow-right-up-line" />
              </a>
              <button
                type="button"
                className="box-btn secondary"
                onClick={handleCopy}
                title="Copy email to clipboard"
              >
                {copied ? <i className="ri-check-line text-green" /> : <i className="ri-file-copy-line" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* GitHub */}
          {PROFILE.githubUrl && (
            <div className="contact-box github-box">
              <div className="box-top">
                <div className="box-icon github"><i className="ri-github-fill" /></div>
                <div>
                  <h3 className="box-title">GitHub Profile</h3>
                  <span className="box-val">{PROFILE.githubUrl}</span>
                </div>
              </div>
              <div className="box-actions">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="box-btn secondary"
                >
                  <span>Visit GitHub</span>
                  <i className="ri-arrow-right-up-line" />
                </a>
              </div>
            </div>
          )}

          {/* LinkedIn */}
          {PROFILE.linkedinUrl && (
            <div className="contact-box linkedin-box">
              <div className="box-top">
                <div className="box-icon linkedin"><i className="ri-linkedin-fill" /></div>
                <div>
                  <h3 className="box-title">LinkedIn Network</h3>
                  <span className="box-val">{PROFILE.linkedinUrl.replace(/^https?:\/\//, '')}</span>
                </div>
              </div>
              <div className="box-actions">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="box-btn secondary"
                >
                  <span>Connect on LinkedIn</span>
                  <i className="ri-arrow-right-up-line" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default BrowserContactPage
