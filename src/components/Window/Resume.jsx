import React, { useState } from 'react'
import Macwindow from './Macwindow'
import { PROFILE } from './About/profileData'
import './resume.scss'

const Resume = ({ windowName, setWindowState, toggleMaximize, isMaximized, ...rest }) => {
  const [viewMode, setViewMode] = useState('document') // 'document' | 'pdf'
  const skillList = Object.values(PROFILE.skills || {})

  return (
    <Macwindow
      windowName={windowName}
      setWindowState={setWindowState}
      toggleMaximize={toggleMaximize}
      isMaximized={isMaximized}
      width="54rem"
      height="42rem"
      {...rest}
    >
      <div className="resume-app-shell">
        {/* Preview Window Toolbar */}
        <div className="resume-toolbar">
          <div className="resume-toolbar-left">
            <span className="resume-file-badge">
              <i className="ri-file-pdf-2-line" aria-hidden="true" />
              <span>Rijvan_Khan_Resume.pdf</span>
            </span>
          </div>

          <div className="resume-toolbar-actions">
            <div className="resume-mode-toggle" role="tablist" aria-label="Resume view mode">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'document'}
                className={`mode-btn ${viewMode === 'document' ? 'active' : ''}`}
                onClick={() => setViewMode('document')}
              >
                <i className="ri-article-line" aria-hidden="true" />
                <span>Document</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'pdf'}
                className={`mode-btn ${viewMode === 'pdf' ? 'active' : ''}`}
                onClick={() => setViewMode('pdf')}
              >
                <i className="ri-file-text-line" aria-hidden="true" />
                <span>PDF View</span>
              </button>
            </div>

            <a
              href="/Rijvaan_Khan_Resume.pdf"
              download="Rijvan_Khan_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-download-btn"
              title="Download updated resume PDF"
            >
              <i className="ri-download-2-line" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {viewMode === 'pdf' ? (
          <div className="resume-pdf">
            <iframe
              src="./Rijvan_Khan_Resume.pdf"
              title="Rijvan Khan Resume PDF"
            />
          </div>
        ) : (
          <div className="resume-doc-scroll">
            <article className="resume-sheet" aria-label="Rijvan Khan Resume">
              {/* Header */}
              <header className="sheet-header">
                <h1 className="sheet-name">{PROFILE.name}</h1>
                <p className="sheet-role">{PROFILE.title}</p>
                <div className="sheet-contact-row">
                  <span>{PROFILE.phone}</span>
                  <span className="sep">|</span>
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                  <span className="sep">|</span>
                  <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                  <span className="sep">|</span>
                  <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                    GitHub Portfolio
                  </a>
                </div>
              </header>

              {/* Summary */}
              <section className="sheet-section">
                <h2 className="sheet-section-title">Summary</h2>
                <p className="sheet-paragraph">{PROFILE.summary}</p>
              </section>

              {/* Technical Skills */}
              <section className="sheet-section">
                <h2 className="sheet-section-title">Technical Skills</h2>
                <div className="sheet-skills-list">
                  {skillList.map((group) => (
                    <div key={group.category} className="sheet-skill-row">
                      <strong>{group.category}:</strong>{' '}
                      <span>{group.items.map((item) => item.name).join(', ')}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Projects */}
              <section className="sheet-section">
                <h2 className="sheet-section-title">Projects</h2>
                <div className="sheet-projects-list">
                  {PROFILE.projects.map((proj) => (
                    <div key={proj.name} className="sheet-entry">
                      <div className="sheet-entry-top">
                        <div className="sheet-entry-title">
                          <strong>{proj.name}</strong> – {proj.tagline}
                        </div>
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sheet-demo-link"
                          >
                            Live Demo
                          </a>
                        )}
                      </div>
                      <div className="sheet-entry-tech">
                        {proj.technologies.join(', ')}
                      </div>
                      <ul className="sheet-bullets">
                        {proj.highlights.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Achievements */}
              <section className="sheet-section">
                <h2 className="sheet-section-title">Achievements</h2>
                {PROFILE.experience.map((ach, idx) => (
                  <div key={idx} className="sheet-entry">
                    <div className="sheet-entry-top">
                      <div className="sheet-entry-title">
                        <strong>{ach.role}</strong>
                      </div>
                      <span className="sheet-entry-date">{ach.period}</span>
                    </div>
                    <div className="sheet-entry-tech">{ach.type}</div>
                    <ul className="sheet-bullets">
                      {ach.achievements.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              {/* Education */}
              <section className="sheet-section">
                <h2 className="sheet-section-title">Education</h2>
                {PROFILE.education.map((edu, idx) => (
                  <div key={idx} className="sheet-entry compact">
                    <div className="sheet-entry-top">
                      <div className="sheet-entry-title">
                        <strong>{edu.institution}</strong>
                      </div>
                      <span className="sheet-entry-date">{edu.period}</span>
                    </div>
                    <div className="sheet-entry-tech">{edu.degree}</div>
                  </div>
                ))}
              </section>

              {/* Certifications */}
              <section className="sheet-section">
                <h2 className="sheet-section-title">Certifications</h2>
                <div className="sheet-certs-list">
                  {PROFILE.certifications.map((cert, idx) => (
                    <p key={idx} className="sheet-paragraph">
                      {cert.title} – {cert.issuer}
                    </p>
                  ))}
                </div>
              </section>
            </article>
          </div>
        )}
      </div>
    </Macwindow>
  )
}

export default Resume
