import React from 'react'
import { PROFILE } from '../About/profileData'

const BrowserResumePage = ({ onNavigate, onOpenApp }) => {
  return (
    <div className="browser-page browser-resume-page" role="document">
      {/* Page Header */}
      <header className="page-header">
        <div className="header-breadcrumbs">
          <button type="button" onClick={() => onNavigate('portfolio://home')} className="crumb-btn">
            Home
          </button>
          <span className="crumb-sep">/</span>
          <span className="crumb-current">Resume</span>
        </div>
        <div className="header-main-row">
          <div>
            <h1 className="page-title">Curriculum Vitae & Credentials</h1>
            <p className="page-subtitle">Verified professional history, technical credentials, and academic background.</p>
          </div>
        </div>
      </header>

      {/* Resume Document Card */}
      <div className="resume-viewer-card">
        <div className="resume-doc-header">
          <div className="doc-icon-wrap" aria-hidden="true">
            <i className="ri-file-pdf-2-line" />
            <span className="doc-ext">PDF</span>
          </div>
          <div className="doc-meta-col">
            <h2 className="doc-filename">Resume.pdf</h2>
            <p className="doc-sub">Rijvan Khan — Senior Full-Stack Engineer</p>
            <div className="doc-badges">
              <span className="badge-pill">Verified PDF</span>
              <span className="badge-pill">macOS Preview Compatible</span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="resume-viewer-actions">
          {onOpenApp && (
            <button
              type="button"
              className="resume-btn primary"
              onClick={() => onOpenApp('resume')}
              title="Open Resume inside macOS Preview window"
            >
              <i className="ri-window-line" aria-hidden="true" />
              <span>Open in Preview Window</span>
            </button>
          )}

          <a
            href={PROFILE.resumePath || './resume.pdf'}
            download="Rijvan_Khan_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn secondary"
            title="Download PDF directly to your device"
          >
            <i className="ri-download-2-line" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Academic Highlights */}
      <section className="resume-sub-section" aria-label="Education and Honors">
        <h3 className="section-title"><i className="ri-graduation-cap-line" /> Education & Honors</h3>
        <div className="academic-grid">
          {PROFILE.education.map((edu, idx) => (
            <div key={idx} className="academic-card">
              <div className="card-top-row">
                <span className="inst-name">{edu.institution}</span>
                <span className="inst-score">{edu.score}</span>
              </div>
              <span className="inst-degree">{edu.degree}</span>
              <span className="inst-period">{edu.period}</span>
            </div>
          ))}
          {PROFILE.achievements.map((ach, idx) => (
            <div key={idx} className="academic-card honor-card">
              <div className="card-top-row">
                <span className="inst-name">{ach.title}</span>
                <span className="inst-score">{ach.rank}</span>
              </div>
              <span className="inst-degree">{ach.project}</span>
              <span className="inst-prize">{ach.prize}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default BrowserResumePage
