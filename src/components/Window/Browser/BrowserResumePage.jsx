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
            <h2 className="doc-filename">Rijvaan_Khan_Resume.pdf</h2>
            <p className="doc-sub">Rijvan Khan — MERN Stack Developer</p>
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
            href={PROFILE.resumePath || './Rijvaan_Khan_Resume.pdf'}
            download="Rijvaan_Khan_Resume.pdf"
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

      {/* Professional Summary */}
      {PROFILE.summary && (
        <section className="resume-sub-section" aria-label="Professional Summary">
          <h3 className="section-title"><i className="ri-file-user-line" /> Professional Summary</h3>
          <div className="resume-summary-card">
            <p>{PROFILE.summary}</p>
          </div>
        </section>
      )}

      {/* Experience */}
      <section className="resume-sub-section" aria-label="Professional Experience">
        <h3 className="section-title"><i className="ri-briefcase-line" /> Professional Experience</h3>
        <div className="resume-experience-list">
          {PROFILE.experience.map((exp, idx) => (
            <div key={idx} className="resume-exp-item">
              <div className="exp-item-header">
                <div className="exp-role-title">
                  <h4>{exp.role}</h4>
                  <span className="exp-company-tag">{exp.company}</span>
                  {exp.type && <span className="exp-team-badge">{exp.type}</span>}
                </div>
                <span className="exp-period-pill">{exp.period}</span>
              </div>
              <ul className="exp-bullet-points">
                {exp.achievements.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects from Resume */}
      {PROFILE.projects && PROFILE.projects.length > 0 && (
        <section className="resume-sub-section" aria-label="Resume Projects">
          <h3 className="section-title"><i className="ri-folder-open-line" /> Key Projects</h3>
          <div className="resume-projects-list">
            {PROFILE.projects.map((proj, pIdx) => (
              <div key={pIdx} className="resume-proj-card">
                <div className="proj-card-header">
                  <div>
                    <h4 className="proj-name">{proj.name} <span className="proj-tagline">• {proj.tagline}</span></h4>
                    <div className="proj-tech-stack">
                      {proj.technologies.map((t) => (
                        <span key={t} className="tech-badge">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="proj-meta-side">
                    <span className="proj-year">{proj.year}</span>
                    {proj.liveUrl && (
                      <button
                        type="button"
                        className="proj-live-pill"
                        onClick={() => onNavigate(proj.liveUrl)}
                        title={`Open live demo for ${proj.name}`}
                      >
                        <i className="ri-external-link-line" /> Live
                      </button>
                    )}
                  </div>
                </div>
                <ul className="proj-bullets">
                  {proj.highlights.map((h, hIdx) => (
                    <li key={hIdx}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Academic Highlights & Certifications */}
      <section className="resume-sub-section" aria-label="Education, Certifications and Honors">
        <h3 className="section-title"><i className="ri-graduation-cap-line" /> Education & Certifications</h3>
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

          {PROFILE.certifications && PROFILE.certifications.map((cert, idx) => (
            <div key={idx} className="academic-card cert-card">
              <div className="card-top-row">
                <span className="inst-name">{cert.title}</span>
                <span className="inst-score">{cert.status || 'Verified'}</span>
              </div>
              <span className="inst-degree">{cert.issuer}</span>
              <span className="inst-period">Certification</span>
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
