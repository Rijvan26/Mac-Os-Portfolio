import React, { useState } from 'react'
import { PROJECTS } from '../Projects/projectData'

const BrowserProjectsPage = ({ onNavigate, onOpenApp }) => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Full Stack', 'Realtime App', 'API Based', 'Dashboard', 'AI App']

  const filtered = selectedCategory === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === selectedCategory)

  return (
    <div className="browser-page browser-projects-page" role="document">
      {/* Page Header */}
      <header className="page-header">
        <div className="header-breadcrumbs">
          <button type="button" onClick={() => onNavigate('portfolio://home')} className="crumb-btn">
            Home
          </button>
          <span className="crumb-sep">/</span>
          <span className="crumb-current">Projects</span>
        </div>
        <div className="header-main-row">
          <div>
            <h1 className="page-title">Portfolio Projects</h1>
            <p className="page-subtitle">Production-grade web applications, full-stack architectures, and live demos.</p>
          </div>
          {onOpenApp && (
            <button
              type="button"
              className="open-native-app-btn"
              onClick={() => onOpenApp('github')}
              title="Open full Finder-style Projects app"
            >
              <i className="ri-folder-open-line" aria-hidden="true" />
              <span>Open in Projects App</span>
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="category-filter-row" role="tablist" aria-label="Project Categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Projects Grid */}
      <div className="projects-catalog-grid" role="list">
        {filtered.map((project) => (
          <article key={project.id} className="catalog-project-card" role="listitem">
            <div className="catalog-card-header">
              <span className="project-category-tag">{project.category}</span>
              {project.status && (
                <span className="project-status-badge">
                  <span className="badge-dot" />
                  {project.status}
                </span>
              )}
            </div>

            <h2 className="project-card-title">{project.name}</h2>
            <p className="project-card-desc">{project.description}</p>

            {/* Tech Badges */}
            <div className="project-tech-list" aria-label="Technologies used">
              {project.technologies.map((t) => (
                <span key={t} className="tech-badge">{t}</span>
              ))}
            </div>

            {/* Actions */}
            <div className="catalog-card-actions">
              {project.liveUrl ? (
                <button
                  type="button"
                  className="catalog-btn primary"
                  onClick={() => onNavigate(project.liveUrl)}
                  title={`Open preview for ${project.name}`}
                >
                  <i className="ri-external-link-line" aria-hidden="true" />
                  <span>Live Demo</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="catalog-btn primary disabled"
                  disabled
                  title="Live Demo not deployed for this project"
                >
                  <i className="ri-global-line" aria-hidden="true" />
                  <span>Live Demo (Unavailable)</span>
                </button>
              )}

              {project.githubUrl && (
                <button
                  type="button"
                  className="catalog-btn secondary"
                  onClick={() => onNavigate(project.githubUrl)}
                  title={`View source code on GitHub`}
                >
                  <i className="ri-github-fill" aria-hidden="true" />
                  <span>Source</span>
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default BrowserProjectsPage
