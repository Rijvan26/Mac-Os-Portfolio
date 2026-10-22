import React from 'react'
import { BOOKMARKS, PORTFOLIO_ROUTES } from './browserRoutes'
import { PROJECTS } from '../Projects/projectData'
import { PROFILE } from '../About/profileData'

const BrowserHome = ({ onNavigate, onOpenApp }) => {
  const featuredProjects = PROJECTS.slice(0, 4)

  return (
    <div className="browser-page browser-home-page" role="document">
      {/* Safari Welcome Banner */}
      <section className="home-hero-card" aria-label="Welcome">
        <div className="hero-compass-icon" aria-hidden="true">
          <i className="ri-compass-3-line" />
        </div>
        <div className="hero-text-col">
          <h1 className="hero-title">Welcome to Safari</h1>
          <p className="hero-subtitle">
            A lightweight portfolio navigation hub. Explore interactive projects, developer profile, technical skills, and verified credentials.
          </p>
        </div>
      </section>

      {/* Bookmarks / Favorites Grid */}
      <section className="home-section" aria-label="Favorites & Quick Links">
        <div className="home-section-header">
          <i className="ri-star-line" aria-hidden="true" />
          <h2 className="home-section-title">Favorites & Bookmarks</h2>
        </div>

        <div className="bookmarks-grid" role="list">
          {BOOKMARKS.map((bookmark) => (
            <button
              key={bookmark.id}
              type="button"
              className="bookmark-card"
              onClick={() => onNavigate(bookmark.url)}
              role="listitem"
              title={`Navigate to ${bookmark.title}`}
            >
              <div className={`bookmark-icon-wrap ${bookmark.category}`}>
                <i className={bookmark.icon} aria-hidden="true" />
              </div>
              <span className="bookmark-title">{bookmark.title}</span>
              <span className="bookmark-badge">
                {bookmark.category === 'external' ? 'External' : 'Route'}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Explore My Work Section */}
      <section className="home-section" aria-label="Explore My Work">
        <div className="home-section-header">
          <i className="ri-folder-open-line" aria-hidden="true" />
          <div className="header-flex">
            <h2 className="home-section-title">Explore My Work</h2>
            <button
              type="button"
              className="section-link-btn"
              onClick={() => onNavigate(PORTFOLIO_ROUTES.PROJECTS)}
            >
              View All ({PROJECTS.length}) <i className="ri-arrow-right-line" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="home-projects-grid">
          {featuredProjects.map((project) => (
            <div key={project.id} className="home-project-card">
              <div className="project-card-top">
                <span className="project-category-pill">{project.category}</span>
                {project.status && <span className="project-status-dot" title={project.status} />}
              </div>

              <h3 className="project-title">{project.name}</h3>
              <p className="project-desc">{project.shortDescription}</p>

              <div className="project-tech-pills">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span key={tech} className="tech-pill">{tech}</span>
                ))}
              </div>

              <div className="project-card-actions">
                {project.liveUrl ? (
                  <button
                    type="button"
                    className="card-action-btn primary"
                    onClick={() => onNavigate(project.liveUrl)}
                    title={`Open preview for ${project.name}`}
                  >
                    <i className="ri-external-link-line" aria-hidden="true" />
                    <span>Live Demo</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="card-action-btn primary disabled"
                    disabled
                    title="Live Demo not deployed for this project"
                  >
                    <i className="ri-global-line" aria-hidden="true" />
                    <span>Live Demo (Unavailable)</span>
                  </button>
                )}
                {onOpenApp && (
                  <button
                    type="button"
                    className="card-action-btn secondary"
                    onClick={() => onOpenApp('github')}
                    title="Open in native Projects Finder app"
                  >
                    <i className="ri-window-line" aria-hidden="true" />
                    <span>Finder</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Developer Profile Banner */}
      <section className="home-profile-banner" aria-label="Developer Information">
        <div className="profile-banner-left">
          <div className="profile-avatar-pill" aria-hidden="true">
            {PROFILE.monogram}
          </div>
          <div className="profile-info-col">
            <h3 className="profile-name">{PROFILE.name}</h3>
            <span className="profile-title">{PROFILE.title} • {PROFILE.location}</span>
          </div>
        </div>

        <div className="profile-banner-actions">
          <button
            type="button"
            className="banner-action-btn"
            onClick={() => onNavigate(PORTFOLIO_ROUTES.ABOUT)}
          >
            <i className="ri-user-smile-line" aria-hidden="true" />
            <span>Read About Me</span>
          </button>
          <button
            type="button"
            className="banner-action-btn"
            onClick={() => onNavigate(PORTFOLIO_ROUTES.RESUME)}
          >
            <i className="ri-file-text-line" aria-hidden="true" />
            <span>View Resume</span>
          </button>
        </div>
      </section>
    </div>
  )
}

export default BrowserHome
