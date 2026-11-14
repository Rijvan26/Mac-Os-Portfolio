import React, { useState } from 'react'

const ProjectCard = ({ project, onSelectProject }) => {
  const [imgError, setImgError] = useState(false)

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelectProject(project)
    }
  }

  // Display top 3-4 technologies, collapse the rest cleanly
  const visibleTech = project.technologies.slice(0, 4)
  const remainingCount = project.technologies.length - visibleTech.length

  return (
    <div
      className="finder-project-card"
      role="button"
      tabIndex={0}
      onClick={() => onSelectProject(project)}
      onKeyDown={handleKeyDown}
      aria-label={`Open details for ${project.name}`}
    >
      {/* Project Preview */}
      <div className="card-media-wrapper">
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={project.name}
            className="card-media-img"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="card-media-placeholder">
            <i className="ri-macbook-line" />
            <span>{project.name} • Preview Placeholder</span>
          </div>
        )}
        <div className="card-category-pill">{project.category}</div>
      </div>

      {/* Card Content */}
      <div className="card-content">
        <div className="card-header-row">
          <h3 className="card-title">{project.name}</h3>
          {project.status && (
            <span className="card-status-badge">
              <span className="status-dot" />
              {project.status}
            </span>
          )}
        </div>

        <p className="card-description">{project.shortDescription}</p>

        {/* Technology Badges */}
        <div className="card-tech-badges">
          {visibleTech.map((tech) => (
            <span key={tech} className="tech-badge">
              {tech}
            </span>
          ))}
          {remainingCount > 0 && (
            <span className="tech-badge-more">+{remainingCount}</span>
          )}
        </div>
      </div>

      {/* Card Action Hint */}
      <div className="card-action-bar">
        <span className="action-hint">
          View Details <i className="ri-arrow-right-s-line" />
        </span>
      </div>
    </div>
  )
}

export default ProjectCard
