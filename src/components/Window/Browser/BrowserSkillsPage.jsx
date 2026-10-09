import React from 'react'
import { PROFILE } from '../About/profileData'

const BrowserSkillsPage = ({ onNavigate }) => {
  const categories = Object.entries(PROFILE.skills)

  return (
    <div className="browser-page browser-skills-page" role="document">
      {/* Page Header */}
      <header className="page-header">
        <div className="header-breadcrumbs">
          <button type="button" onClick={() => onNavigate('portfolio://home')} className="crumb-btn">
            Home
          </button>
          <span className="crumb-sep">/</span>
          <span className="crumb-current">Skills</span>
        </div>
        <div className="header-main-row">
          <div>
            <h1 className="page-title">Technical Competencies</h1>
            <p className="page-subtitle">Grouped technologies across frontend, backend, databases, tools, and design.</p>
          </div>
        </div>
      </header>

      {/* Skills Categories Grid */}
      <div className="browser-skills-grid">
        {categories.map(([key, group]) => (
          <div key={key} className={`skills-card category-${key}`}>
            <div className="skills-card-header">
              <span className={`cat-icon ${key}-icon`}>
                <i className={group.icon} aria-hidden="true" />
              </span>
              <div>
                <h2 className="cat-title">{group.category}</h2>
                <span className="cat-sub">{group.subtitle}</span>
              </div>
            </div>

            <div className="cat-badge-list" role="list">
              {group.items.map((skill) => (
                <div key={skill.name} className="cat-badge-item" role="listitem">
                  <span className="badge-name">{skill.name}</span>
                  {skill.level && <span className="badge-level">{skill.level}</span>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BrowserSkillsPage
