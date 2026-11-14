import React from 'react'
import { PROFILE } from './profileData'

const ResumeSection = ({ onOpenResume }) => {
  if (!PROFILE.resumePath) return null

  return (
    <section className="about-section about-resume-section" aria-label="Resume & Credentials">
      <div className="section-title-wrap">
        <i className="ri-file-text-line" aria-hidden="true" />
        <h2 className="section-title">Resume & Credentials</h2>
      </div>

      <div className="resume-card">
        <div className="resume-card-left">
          <div className="resume-pdf-icon-wrap" aria-hidden="true">
            <i className="ri-file-pdf-2-line" />
            <span className="pdf-tag">PDF</span>
          </div>
          <div className="resume-meta-info">
            <h3 className="resume-filename">Rijvaan_Khan_Resume.pdf</h3>
            <span className="resume-subtitle">MERN Stack Developer CV • Verified Credentials</span>
            <div className="resume-tags-row">
              <span className="resume-pill">2026 Updated</span>
              <span className="resume-pill">Ready to View</span>
            </div>
          </div>
        </div>

        <div className="resume-card-actions">
          <button
            type="button"
            className="resume-action-btn primary-btn"
            onClick={onOpenResume}
            title="Open Resume Window in macOS Preview"
          >
            <i className="ri-window-line" aria-hidden="true" />
            <span>Open Preview</span>
          </button>

          <a
            href={PROFILE.resumePath}
            download="Rijvaan_Khan_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-action-btn secondary-btn"
            title="Download or View PDF in browser tab"
          >
            <i className="ri-download-2-line" aria-hidden="true" />
            <span>Download</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default ResumeSection
