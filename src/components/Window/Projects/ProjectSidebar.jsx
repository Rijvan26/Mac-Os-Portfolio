import React from 'react'
import { PROJECTS, CATEGORIES, FEATURED_PROJECTS, CATEGORY_COUNTS } from './projectData'

const ProjectSidebar = ({
  currentFilter = 'all',
  onSelectFilter,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  const handleItemClick = (filterKey) => {
    onSelectFilter(filterKey)
    if (onCloseMobile) onCloseMobile()
  }

  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'full stack':
        return 'ri-stack-line'
      case 'realtime app':
        return 'ri-pulse-line'
      case 'api based':
      case 'api app':
        return 'ri-cloud-line'
      case 'dashboard':
        return 'ri-dashboard-3-line'
      case 'ai app':
        return 'ri-robot-2-line'
      case 'content app':
        return 'ri-article-line'
      case 'media app':
        return 'ri-disc-line'
      case 'productivity':
        return 'ri-checkbox-circle-line'
      default:
        return 'ri-folder-3-line'
    }
  }

  return (
    <aside 
      className={`finder-sidebar ${isOpenMobile ? 'mobile-open' : ''}`}
      aria-label="Projects navigation sidebar"
    >
      <div className="sidebar-scrollable">
        {/* Main Section */}
        <div className="sidebar-group">
          <div className="sidebar-section-title">Projects</div>
          
          <button
            type="button"
            className={`sidebar-item ${currentFilter === 'all' ? 'active' : ''}`}
            onClick={() => handleItemClick('all')}
            aria-current={currentFilter === 'all' ? 'page' : undefined}
          >
            <span className="sidebar-icon">
              <i className="ri-folder-fill" />
            </span>
            <span className="sidebar-label">All Projects</span>
            <span className="sidebar-count">{PROJECTS.length}</span>
          </button>

          <button
            type="button"
            className={`sidebar-item ${currentFilter === 'featured' ? 'active' : ''}`}
            onClick={() => handleItemClick('featured')}
            aria-current={currentFilter === 'featured' ? 'page' : undefined}
          >
            <span className="sidebar-icon star-icon">
              <i className="ri-sparkling-fill" />
            </span>
            <span className="sidebar-label">Featured</span>
            <span className="sidebar-count">{FEATURED_PROJECTS.length}</span>
          </button>
        </div>

        {/* Categories Section */}
        <div className="sidebar-group">
          <div className="sidebar-section-title">Categories</div>
          {CATEGORIES.map((category) => {
            const isActive = currentFilter === category
            return (
              <button
                key={category}
                type="button"
                className={`sidebar-item ${isActive ? 'active' : ''}`}
                onClick={() => handleItemClick(category)}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="sidebar-icon">
                  <i className={getCategoryIcon(category)} />
                </span>
                <span className="sidebar-label">{category}</span>
                <span className="sidebar-count">{CATEGORY_COUNTS[category] || 0}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Mobile Drawer Close Button */}
      {isOpenMobile && (
        <button
          type="button"
          className="sidebar-close-btn"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
        >
          <i className="ri-close-line" />
        </button>
      )}
    </aside>
  )
}

export default ProjectSidebar
