import React, { useState } from 'react'
import { PROFILE } from './profileData'

const ContactSection = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    if (PROFILE.email && navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2200)
      })
    }
  }

  return (
    <section className="about-section about-contact-section" aria-label="Contact Information">
      <div className="section-title-wrap">
        <i className="ri-send-plane-2-line" aria-hidden="true" />
        <h2 className="section-title">Get in Touch</h2>
      </div>

      <div className="contact-main-card">
        <div className="contact-text-col">
          <h3 className="contact-heading">Let's build something great</h3>
          <p className="contact-sub">
            Open for full-stack engineering roles, microservices architecture, and technical collaboration.
          </p>
          <div className="contact-availability">
            <span className="avail-dot" aria-hidden="true" />
            <span>Currently {PROFILE.status} ({PROFILE.location})</span>
          </div>
        </div>

        <div className="contact-actions-grid" role="list">
          {/* Email action */}
          {PROFILE.email && (
            <div className="contact-action-item" role="listitem">
              <div className="action-top">
                <div className="action-icon-wrap email-icon" aria-hidden="true">
                  <i className="ri-mail-line" />
                </div>
                <div className="action-details">
                  <span className="action-label">Email</span>
                  <span className="action-val" title={PROFILE.email}>{PROFILE.email}</span>
                </div>
              </div>
              <div className="action-buttons-wrap">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=Project%20Inquiry`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-btn-link"
                  title="Compose message in Gmail"
                >
                  <span>Send</span>
                  <i className="ri-arrow-right-up-line" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="action-btn-copy"
                  onClick={handleCopyEmail}
                  title={copied ? "Copied!" : "Copy email address to clipboard"}
                  aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
                >
                  {copied ? (
                    <i className="ri-check-line copied-icon" aria-hidden="true" />
                  ) : (
                    <i className="ri-file-copy-line" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          )}

          {/* GitHub action */}
          {PROFILE.githubUrl && (
            <div className="contact-action-item" role="listitem">
              <div className="action-top">
                <div className="action-icon-wrap github-icon" aria-hidden="true">
                  <i className="ri-github-fill" />
                </div>
                <div className="action-details">
                  <span className="action-label">GitHub</span>
                  <span className="action-val">Repositories & Source</span>
                </div>
              </div>
              <div className="action-buttons-wrap">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-btn-link"
                  title="Open GitHub profile in new tab"
                >
                  <span>Profile</span>
                  <i className="ri-arrow-right-up-line" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {/* LinkedIn action */}
          {PROFILE.linkedinUrl && (
            <div className="contact-action-item" role="listitem">
              <div className="action-top">
                <div className="action-icon-wrap linkedin-icon" aria-hidden="true">
                  <i className="ri-linkedin-fill" />
                </div>
                <div className="action-details">
                  <span className="action-label">LinkedIn</span>
                  <span className="action-val">Professional Network</span>
                </div>
              </div>
              <div className="action-buttons-wrap">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-btn-link"
                  title="Connect on LinkedIn"
                >
                  <span>Connect</span>
                  <i className="ri-arrow-right-up-line" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {/* Phone action */}
          {PROFILE.phone && (
            <div className="contact-action-item" role="listitem">
              <div className="action-top">
                <div className="action-icon-wrap phone-icon" aria-hidden="true">
                  <i className="ri-phone-line" />
                </div>
                <div className="action-details">
                  <span className="action-label">Phone</span>
                  <span className="action-val">{PROFILE.phone}</span>
                </div>
              </div>
              <div className="action-buttons-wrap">
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="action-btn-link"
                  title="Call via phone"
                >
                  <span>Call</span>
                  <i className="ri-phone-fill" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ContactSection
