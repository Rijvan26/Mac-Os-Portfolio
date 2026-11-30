import React, { useState } from 'react'
import Mackwindow from './Macwindow'
import { PROFILE } from './About/profileData'
import './contact.scss'

const Contact = ({
  windowName = 'contact',
  setWindowState,
  toggleMaximize,
  isMaximized,
  isMinimized,
  isFocused,
  zIndex,
  bringToFront,
  ...rest
}) => {
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = () => {
    if (PROFILE.email && navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2400)
      })
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(formData.subject.trim() || 'Portfolio Inquiry')
    const body = encodeURIComponent(
      `Hello Rizwan,\n\n${formData.message}\n\n---\nSender: ${formData.name || 'Anonymous'}\nContact: ${formData.email || 'Not specified'}`
    )
    
    // Launch Gmail composer with prefilled details
    const mailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=${subject}&body=${body}`
    window.open(mailUrl, '_blank')

    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4500)
  }

  return (
    <Mackwindow
      windowName={windowName}
      width="720px"
      height="500px"
      setWindowState={setWindowState}
      toggleMaximize={toggleMaximize}
      isMaximized={isMaximized}
      isMinimized={isMinimized}
      isFocused={isFocused}
      zIndex={zIndex}
      bringToFront={bringToFront}
      {...rest}
    >
      <div className="contact-window-content" role="region" aria-label="Contact Information and Message Composer">
        {/* Left Sidebar: Quick Contacts */}
        <aside className="contact-sidebar">
          <div className="contact-avatar-block">
            <div className="contact-avatar">
              <img src="/profile.jpg" alt={PROFILE.name} />
              <span className="online-indicator" title="Available" aria-hidden="true" />
            </div>
            <div className="contact-identity">
              <h3>{PROFILE.name}</h3>
              <p className="contact-title">{PROFILE.title}</p>
              <div className="contact-status-pill">
                <span className="dot" aria-hidden="true" />
                <span>{PROFILE.status}</span>
              </div>
            </div>
          </div>

          <div className="contact-channels">
            <div className="channel-card email-channel">
              <div className="channel-icon" aria-hidden="true">
                <i className="ri-mail-line" />
              </div>
              <div className="channel-info">
                <span className="channel-label">Email Address</span>
                <span className="channel-value" title={PROFILE.email}>{PROFILE.email}</span>
              </div>
              <div className="channel-actions">
                <button
                  type="button"
                  className="channel-action-btn"
                  onClick={handleCopyEmail}
                  title={copied ? 'Copied!' : 'Copy Email'}
                  aria-label="Copy Email"
                >
                  {copied ? <i className="ri-check-line copied" /> : <i className="ri-file-copy-line" />}
                </button>
              </div>
            </div>

            {PROFILE.githubUrl && (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-card link-channel"
                title="Open GitHub"
              >
                <div className="channel-icon" aria-hidden="true">
                  <i className="ri-github-fill" />
                </div>
                <div className="channel-info">
                  <span className="channel-label">GitHub</span>
                  <span className="channel-value">Explore Repositories</span>
                </div>
                <i className="ri-arrow-right-up-line channel-arrow" aria-hidden="true" />
              </a>
            )}

            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-card link-channel"
                title="Open LinkedIn"
              >
                <div className="channel-icon" aria-hidden="true">
                  <i className="ri-linkedin-fill" />
                </div>
                <div className="channel-info">
                  <span className="channel-label">LinkedIn</span>
                  <span className="channel-value">Professional Network</span>
                </div>
                <i className="ri-arrow-right-up-line channel-arrow" aria-hidden="true" />
              </a>
            )}

            {PROFILE.phone && (
              <div className="channel-card phone-channel">
                <div className="channel-icon" aria-hidden="true">
                  <i className="ri-phone-line" />
                </div>
                <div className="channel-info">
                  <span className="channel-label">Phone</span>
                  <span className="channel-value" title={PROFILE.phone}>{PROFILE.phone}</span>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Right Main Panel: Compose Form */}
        <div className="contact-main">
          <div className="contact-header">
            <h2>Send a Direct Message</h2>
            <p>Have an inquiry or project proposal? Send a note directly to my inbox.</p>
          </div>

          {submitted && (
            <div className="contact-success-banner" role="status">
              <i className="ri-checkbox-circle-fill" aria-hidden="true" />
              <span>Email draft opened in your email client! Thank you for reaching out.</span>
            </div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. John Doe"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. john@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Project inquiry / Opportunity"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Write your message here..."
                required
              />
            </div>

            <div className="form-footer">
              <button type="submit" className="contact-submit-btn">
                <i className="ri-send-plane-fill" aria-hidden="true" />
                <span>Send via Email</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </Mackwindow>
  )
}

export default Contact
