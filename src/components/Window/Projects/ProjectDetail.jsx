import React, { useState, useEffect } from 'react'

const ProjectDetail = ({ project, onBack }) => {
  const [imgError, setImgError] = useState(false)

  // Escape key to navigate back
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onBack()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onBack])

  if (!project) return null

  const hasGithub = Boolean(project.githubUrl)
  const hasLiveDemo = Boolean(project.liveUrl)

  return (
    <div className="finder-project-detail" tabIndex={-1}>
      {/* Top Navigation Bar inside Detail */}
      <div className="detail-topbar">
        <button
          type="button"
          className="detail-back-btn"
          onClick={onBack}
          aria-label="Back to projects list"
        >
          <i className="ri-arrow-left-s-line" />
          <span>Back to Projects</span>
        </button>

        <div className="detail-header-meta">
          <span className="detail-category-pill">{project.category}</span>
          {project.status && (
            <span className="detail-status-pill">
              <span className="status-dot" />
              {project.status}
            </span>
          )}
        </div>
      </div>

      {/* Scrollable Content Body */}
      <div className="detail-scroll-body">
        {/* Large Media Preview */}
        <div className="detail-media-banner">
          {project.image && !imgError ? (
            <img
              src={project.image}
              alt={project.name}
              className="detail-banner-img"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="detail-banner-placeholder">
              <i className="ri-macbook-line" />
              <span>{project.name}</span>
            </div>
          )}
        </div>

        {/* Project Header & Actions */}
        <div className="detail-heading-row">
          <div className="detail-title-group">
            <h2 className="detail-title">{project.name}</h2>
            <p className="detail-lead">{project.shortDescription}</p>
          </div>

          {/* Action Links */}
          <div className="detail-action-buttons">
            {hasLiveDemo ? (
              <>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-btn primary-btn"
                  title={`Open Live Demo for ${project.name}`}
                >
                  <i className="ri-global-line" />
                  <span>Live Demo</span>
                  <i className="ri-external-link-line btn-ext-icon" />
                </a>

                <button
                  type="button"
                  className="detail-btn browser-btn"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent('portfolio-open-app', { detail: { appId: 'browser' } })
                    )
                    window.dispatchEvent(
                      new CustomEvent('portfolio-browser-navigate', {
                        detail: { url: project.liveUrl, title: project.name }
                      })
                    )
                  }}
                  title={`Open preview for ${project.name} in Safari Browser`}
                >
                  <i className="ri-compass-3-line" aria-hidden="true" />
                  <span>Open in Browser</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                className="detail-btn primary-btn disabled-btn"
                disabled
                title="Live demo is not available for this project"
              >
                <i className="ri-global-line" />
                <span>Live Demo (Unavailable)</span>
              </button>
            )}

            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="detail-btn secondary-btn"
                title={`Open GitHub Repository for ${project.name}`}
              >
                <i className="ri-github-fill" />
                <span>GitHub</span>
                <i className="ri-external-link-line btn-ext-icon" />
              </a>
            )}
          </div>
        </div>

        {/* Detail Sections */}
        <div className="detail-grid-info">
          {/* Overview & Features */}
          <div className="detail-section">
            <h4 className="detail-section-title">
              <i className="ri-information-line" />
              Overview
            </h4>
            <p className="detail-body-text">{project.description}</p>

            {project.features && project.features.length > 0 && (
              <div className="detail-features-wrapper">
                <h4 className="detail-section-title sub-title">
                  <i className="ri-list-check" />
                  Key Features
                </h4>
                <ul className="detail-features-list">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="feature-item">
                      <i className="ri-check-line" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Technologies & Metadata */}
          <div className="detail-section detail-sidebar-col">
            <div className="detail-meta-box">
              <h4 className="detail-section-title">
                <i className="ri-code-box-line" />
                Technologies
              </h4>
              <div className="detail-tech-cloud">
                {project.technologies.map((tech) => (
                  <span key={tech} className="detail-tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-meta-box">
              <h4 className="detail-section-title">
                <i className="ri-folder-info-line" />
                Project Details
              </h4>
              <div className="meta-key-value">
                <div className="meta-pair">
                  <span className="meta-key">Category</span>
                  <span className="meta-val">{project.category}</span>
                </div>
                <div className="meta-pair">
                  <span className="meta-key">Status</span>
                  <span className="meta-val status-val">{project.status}</span>
                </div>
                {hasLiveDemo && (
                  <div className="meta-pair">
                    <span className="meta-key">Deployment</span>
                    <span className="meta-val">Active / Cloud</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetail
