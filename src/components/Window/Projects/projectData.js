import rawProjects from '../../../assets/github.json'

/**
 * Normalizes project data from github.json into a consistent, data-driven structure.
 * Preserves all original project details without fabricating URLs or technologies.
 */
export const PROJECTS = rawProjects.map((item) => {
  const hasValidUrl = (url) => {
    if (!url || typeof url !== 'string') return false
    const trimmed = url.trim()
    return (trimmed.startsWith('http://') || trimmed.startsWith('https://')) && !trimmed.includes('#')
  }

  return {
    id: item.id,
    name: item.title || `Project ${item.id}`,
    shortDescription: item.description || '',
    description: item.description || '',
    technologies: Array.isArray(item.tech) ? item.tech : [],
    features: Array.isArray(item.features) ? item.features : [],
    githubUrl: hasValidUrl(item.repoLink) ? item.repoLink.trim() : '',
    liveUrl: hasValidUrl(item.liveLink) ? item.liveLink.trim() : '',
    image: item.image || '',
    category: item.category || 'General',
    status: item.status || 'Completed',
    // Featured selection: Projects with rich capabilities (e.g. Full Stack, Realtime, Dashboard, AI)
    featured: [1, 2, 3, 4, 5, 6].includes(item.id),
  }
})

// Extract unique categories preserving order of appearance
export const CATEGORIES = Array.from(
  new Set(PROJECTS.map((p) => p.category).filter(Boolean))
)

// Featured projects subset
export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured)

// Category count map
export const CATEGORY_COUNTS = PROJECTS.reduce((acc, p) => {
  acc[p.category] = (acc[p.category] || 0) + 1
  return acc
}, {})
