import React from 'react'

const ProjectToolbar = ({
  currentFilter = 'all',
  selectedProject = null,
  onBack,
  searchQuery = '',
  onSearchChange,
  onClearSearch,
  itemCount = 0,
  onToggleMobileSidebar,
}) => {
  const getFilterLabel = () => {
    if (searchQuery.trim()) return `Search: "${searchQuery.trim()}"`
    if (currentFilter === 'all') return 'All Projects'
    if (currentFilter === 'featured') return 'Featured'
    return currentFilter
  }

  const handleInputFocus = () => {
    if (selectedProject && onBack) {
      onBack()
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClearSearch()
    }
  }

  return (
    <header className="finder-toolbar" aria-label="Projects toolbar">
      {/* Left: Navigation Buttons & Breadcrumbs */}
      <div className="toolbar-left">
        {/* Mobile Sidebar Toggle */}
        <button
          type="button"
          className="toolbar-btn mobile-sidebar-toggle"
          onClick={onToggleMobileSidebar}
          aria-label="Toggle navigation sidebar"
          title="Toggle Sidebar"
        >
          <i className="ri-side-bar-line" />
        </button>

        {/* Back Button */}
        <button
          type="button"
          className={`toolbar-btn back-nav-btn ${selectedProject ? 'enabled' : 'disabled'}`}
          onClick={selectedProject ? onBack : undefined}
          disabled={!selectedProject}
          aria-label="Back to projects list"
          title="Back"
        >
          <i className="ri-arrow-left-s-line" />
        </button>

        {/* Breadcrumb path */}
        <nav className="toolbar-breadcrumbs" aria-label="Breadcrumb">
          <span className="crumb-root">Projects</span>
          <i className="ri-arrow-right-s-line crumb-separator" />
          <span 
            className={`crumb-item ${!selectedProject ? 'active' : 'clickable'}`}
            onClick={selectedProject ? onBack : undefined}
          >
            {getFilterLabel()}
          </span>
          {selectedProject && (
            <>
              <i className="ri-arrow-right-s-line crumb-separator" />
              <span className="crumb-item active current-project-crumb">
                {selectedProject.name}
              </span>
            </>
          )}
        </nav>
      </div>

      {/* Right: Search Input & Item Count */}
      <div className="toolbar-right">
        {/* Search Field */}
        <div className="finder-search-box">
          <i className="ri-search-line search-icon" aria-hidden="true" />
          <input
            type="text"
            className="finder-search-input"
            placeholder="Search projects, tech..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={handleInputFocus}
            onKeyDown={handleKeyDown}
            aria-label="Search projects by name, description, or technology"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={(e) => {
                e.stopPropagation()
                onClearSearch()
              }}
              aria-label="Clear search query"
              title="Clear Search"
            >
              <i className="ri-close-circle-fill" />
            </button>
          )}
        </div>

        {/* Count Badge */}
        <div className="toolbar-count-badge" aria-live="polite">
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </div>
      </div>
    </header>
  )
}

export default ProjectToolbar
