import React, { useState, useMemo, useCallback } from 'react'
import Macwindow from './Macwindow'
import { PROJECTS, FEATURED_PROJECTS } from './Projects/projectData'
import ProjectSidebar from './Projects/ProjectSidebar'
import ProjectToolbar from './Projects/ProjectToolbar'
import ProjectCard from './Projects/ProjectCard'
import ProjectDetail from './Projects/ProjectDetail'
import './github.scss'

const Github = ({
  windowName = 'github',
  setWindowState,
  toggleMaximize,
  isMaximized,
  isMinimized,
  isFocused,
  zIndex,
  bringToFront,
  ...rest
}) => {
  const [currentFilter, setCurrentFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  // Filter projects based on sidebar category selection and search query
  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    // 1. If actively searching, search across all projects so user finds everything
    if (query) {
      return PROJECTS.filter((p) => {
        const matchName = (p.name || '').toLowerCase().includes(query)
        const matchDesc =
          (p.description || '').toLowerCase().includes(query) ||
          (p.shortDescription || '').toLowerCase().includes(query)
        const matchTech = (p.technologies || []).some((tech) =>
          (tech || '').toLowerCase().includes(query)
        )
        const matchFeatures = (p.features || []).some((feat) =>
          (feat || '').toLowerCase().includes(query)
        )
        const matchCategory = (p.category || '').toLowerCase().includes(query)

        return matchName || matchDesc || matchTech || matchFeatures || matchCategory
      })
    }

    // 2. If no search query, filter by sidebar category selection
    if (currentFilter === 'featured') {
      return FEATURED_PROJECTS
    }
    if (currentFilter !== 'all') {
      return PROJECTS.filter((p) => (p.category || '').toLowerCase() === currentFilter.toLowerCase())
    }

    return PROJECTS
  }, [currentFilter, searchQuery])

  // Handlers
  const handleSelectFilter = useCallback((filterKey) => {
    setCurrentFilter(filterKey)
    setSearchQuery('')
    setSelectedProject(null)
    setMobileSidebarOpen(false)
  }, [])

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project)
  }, [])

  const handleBackToGrid = useCallback(() => {
    setSelectedProject(null)
  }, [])

  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value)
    setSelectedProject(null)
  }, [])

  const handleClearSearch = useCallback(() => {
    setSearchQuery('')
    setSelectedProject(null)
  }, [])

  const handleResetFilters = useCallback(() => {
    setCurrentFilter('all')
    setSearchQuery('')
    setSelectedProject(null)
  }, [])

  const handleToggleMobileSidebar = useCallback(() => {
    setMobileSidebarOpen((prev) => !prev)
  }, [])

  return (
    <Macwindow
      windowName={windowName}
      setWindowState={setWindowState}
      toggleMaximize={toggleMaximize}
      isMaximized={isMaximized}
      isMinimized={isMinimized}
      isFocused={isFocused}
      zIndex={zIndex}
      bringToFront={bringToFront}
      width="54rem"
      height="34rem"
      title="Projects"
      {...rest}
    >
      <div className="finder-window-body">
        {/* Finder Toolbar */}
        <ProjectToolbar
          currentFilter={currentFilter}
          selectedProject={selectedProject}
          onBack={handleBackToGrid}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          onClearSearch={handleClearSearch}
          itemCount={filteredProjects.length}
          onToggleMobileSidebar={handleToggleMobileSidebar}
        />

        {/* Finder Layout: Left Sidebar + Main Content */}
        <div className="finder-main-area">
          <ProjectSidebar
            currentFilter={currentFilter}
            onSelectFilter={handleSelectFilter}
            isOpenMobile={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />

          {/* Backdrop for mobile drawer */}
          {mobileSidebarOpen && (
            <div
              className="finder-mobile-backdrop"
              onClick={() => setMobileSidebarOpen(false)}
              aria-hidden="true"
            />
          )}

          {/* Main Content Pane */}
          <section className="finder-content" aria-label="Projects view">
            {selectedProject ? (
              <ProjectDetail
                project={selectedProject}
                onBack={handleBackToGrid}
              />
            ) : filteredProjects.length > 0 ? (
              <div className="finder-cards-grid">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelectProject={handleSelectProject}
                  />
                ))}
              </div>
            ) : (
              <div className="finder-empty-state">
                <div className="empty-icon-wrap">
                  <i className="ri-search-eye-line" />
                </div>
                <h3 className="empty-title">No projects found</h3>
                <p className="empty-desc">
                  {searchQuery
                    ? `No projects matched "${searchQuery}". Try searching for another name or technology.`
                    : `No projects found in this category.`}
                </p>
                <button
                  type="button"
                  className="empty-reset-btn"
                  onClick={handleResetFilters}
                >
                  Show All Projects
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </Macwindow>
  )
}

export default Github