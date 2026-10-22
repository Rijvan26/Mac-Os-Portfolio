import React from 'react'
import { PROFILE } from '../About/profileData'

const BrowserAboutPage = ({ onNavigate, onOpenApp }) => {
  return (
    <div className="browser-page browser-about-page" role="document">
      {/* Page Header */}
      <header className="page-header">
        <div className="header-breadcrumbs">
          <button type="button" onClick={() => onNavigate('portfolio://home')} className="crumb-btn">
            Home
          </button>
          <span className="crumb-sep">/</span>
          <span className="crumb-current">About</span>
        </div>
        <div className="header-main-row">
          <div>
            <h1 className="page-title">Developer Profile</h1>
            <p className="page-subtitle">Background, core engineering philosophy, and experience timeline.</p>
          </div>
          {onOpenApp && (
            <button
              type="button"
              className="open-native-app-btn"
              onClick={() => onOpenApp('note')}
              title="Open full interactive macOS About app"
            >
              <i className="ri-user-smile-line" aria-hidden="true" />
              <span>Open in About App</span>
            </button>
          )}
        </div>
      </header>

      {/* Developer Identity Card */}
      <div className="about-browser-card hero-identity">
        <div className="identity-avatar-wrap" aria-hidden="true">
          <span className="avatar-monogram">{PROFILE.monogram}</span>
        </div>
        <div className="identity-info-col">
          <div className="identity-name-row">
            <h2 className="identity-name">{PROFILE.name}</h2>
            <span className="identity-status-tag">
              <span className="status-dot" />
              {PROFILE.status}
            </span>
          </div>
          <p className="identity-role">{PROFILE.title}</p>
          <div className="identity-meta-row">
            <span className="meta-item">
              <i className="ri-map-pin-2-line" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
            <span className="meta-item">
              <i className="ri-mail-line" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </span>
            <span className="meta-item">
              <i className="ri-phone-line" aria-hidden="true" />
              <span>{PROFILE.phone}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      {PROFILE.summary && (
        <div className="about-browser-card summary-card">
          <div className="summary-card-header">
            <i className="ri-quote-text" aria-hidden="true" />
            <span>Professional Summary</span>
          </div>
          <p className="summary-card-text">{PROFILE.summary}</p>
        </div>
      )}

      {/* Narrative Highlights */}
      <div className="narrative-cards-grid">
        <div className="narrative-box">
          <span className="box-label"><i className="ri-code-box-line" /> Profile</span>
          <p className="box-text">{PROFILE.about.developerType}</p>
        </div>
        <div className="narrative-box">
          <span className="box-label"><i className="ri-stack-line" /> Core Stack</span>
          <p className="box-text">{PROFILE.about.technologies}</p>
        </div>
        <div className="narrative-box">
          <span className="box-label"><i className="ri-heart-pulse-line" /> What I Enjoy</span>
          <p className="box-text">{PROFILE.about.enjoyBuilding}</p>
        </div>
        <div className="narrative-box">
          <span className="box-label"><i className="ri-lightbulb-line" /> Next Focus</span>
          <p className="box-text">{PROFILE.about.learningAndInterests}</p>
        </div>
      </div>

      {/* Experience Journey */}
      <section className="about-browser-section" aria-label="Professional Experience">
        <h3 className="section-title"><i className="ri-history-line" /> Experience & Milestones</h3>
        <div className="experience-timeline-list">
          {PROFILE.experience.map((exp, idx) => (
            <div key={idx} className="timeline-entry">
              <div className="entry-period-badge">{exp.period}</div>
              <div className="entry-content">
                <h4 className="entry-role">
                  {exp.role} • <span className="entry-company">{exp.company}</span>
                  {exp.type && <span className="entry-team-pill"> • {exp.type}</span>}
                </h4>
                <ul className="entry-bullets">
                  {exp.achievements.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Navigation Footer */}
      <div className="about-page-footer">
        <button
          type="button"
          className="footer-nav-btn"
          onClick={() => onNavigate('portfolio://skills')}
        >
          <i className="ri-code-s-slash-line" aria-hidden="true" />
          <span>View Technical Skills</span>
        </button>
        <button
          type="button"
          className="footer-nav-btn"
          onClick={() => onNavigate('portfolio://resume')}
        >
          <i className="ri-file-text-line" aria-hidden="true" />
          <span>View Resume</span>
        </button>
      </div>
    </div>
  )
}

export default BrowserAboutPage
