/**
 * browserRoutes.js
 * Controlled portfolio navigation definitions for the Safari-inspired browser.
 * Strictly uses existing portfolio routes and real external URLs.
 */

export const PORTFOLIO_ROUTES = {
  HOME: 'portfolio://home',
  PROJECTS: 'portfolio://projects',
  ABOUT: 'portfolio://about',
  SKILLS: 'portfolio://skills',
  RESUME: 'portfolio://resume',
  CONTACT: 'portfolio://contact',
}

export const BOOKMARKS = [
  {
    id: 'home',
    title: 'Home',
    url: PORTFOLIO_ROUTES.HOME,
    icon: 'ri-home-4-line',
    category: 'internal',
  },
  {
    id: 'projects',
    title: 'Projects',
    url: PORTFOLIO_ROUTES.PROJECTS,
    icon: 'ri-folder-line',
    category: 'internal',
  },
  {
    id: 'about',
    title: 'About Me',
    url: PORTFOLIO_ROUTES.ABOUT,
    icon: 'ri-user-line',
    category: 'internal',
  },
  {
    id: 'skills',
    title: 'Skills',
    url: PORTFOLIO_ROUTES.SKILLS,
    icon: 'ri-code-s-slash-line',
    category: 'internal',
  },
  {
    id: 'resume',
    title: 'Resume',
    url: PORTFOLIO_ROUTES.RESUME,
    icon: 'ri-file-text-line',
    category: 'internal',
  },
  {
    id: 'contact',
    title: 'Contact',
    url: PORTFOLIO_ROUTES.CONTACT,
    icon: 'ri-send-plane-2-line',
    category: 'internal',
  },
  {
    id: 'github',
    title: 'GitHub',
    url: 'https://github.com',
    icon: 'ri-github-fill',
    category: 'external',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    url: 'https://www.linkedin.com/in/rijvaan-khan',
    icon: 'ri-linkedin-fill',
    category: 'external',
  },
  {
    id: 'snake',
    title: 'Snake Game',
    url: 'https://snakerizzz.netlify.app/',
    icon: 'ri-gamepad-line',
    category: 'external',
  },
]

/**
 * Resolves user input or click to a recognized destination.
 * Supports exact routes, keywords, and known external domains.
 */
export function resolveRoute(input) {
  if (!input) return { type: 'internal', route: PORTFOLIO_ROUTES.HOME }

  const trimmed = input.trim()
  const lower = trimmed.toLowerCase()

  // 1. Direct portfolio route match
  if (lower === 'portfolio://home' || lower === 'home' || lower === 'start') {
    return { type: 'internal', route: PORTFOLIO_ROUTES.HOME }
  }
  if (lower === 'portfolio://projects' || lower === 'projects' || lower === 'work' || lower === 'apps') {
    return { type: 'internal', route: PORTFOLIO_ROUTES.PROJECTS }
  }
  if (lower === 'portfolio://about' || lower === 'about' || lower === 'bio' || lower === 'whoami' || lower === 'profile') {
    return { type: 'internal', route: PORTFOLIO_ROUTES.ABOUT }
  }
  if (lower === 'portfolio://skills' || lower === 'skills' || lower === 'tech' || lower === 'stack') {
    return { type: 'internal', route: PORTFOLIO_ROUTES.SKILLS }
  }
  if (lower === 'portfolio://resume' || lower === 'resume' || lower === 'cv' || lower === 'pdf') {
    return { type: 'internal', route: PORTFOLIO_ROUTES.RESUME }
  }
  if (lower === 'portfolio://contact' || lower === 'contact' || lower === 'email' || lower === 'hire') {
    return { type: 'internal', route: PORTFOLIO_ROUTES.CONTACT }
  }

  // 2. Keyword match for external destinations
  if (lower === 'github' || lower === 'https://github.com' || lower.startsWith('https://github.com')) {
    return {
      type: 'external',
      route: trimmed.startsWith('http') ? trimmed : 'https://github.com',
      title: 'GitHub — Open Source Repositories',
      description: 'Explore code repositories, commits, and contributions.',
    }
  }

  if (lower === 'linkedin' || lower === 'https://linkedin.com' || lower.includes('linkedin.com')) {
    return {
      type: 'external',
      route: trimmed.startsWith('http') ? trimmed : 'https://www.linkedin.com/in/rijvaan-khan',
      title: 'LinkedIn — Professional Profile',
      description: 'View professional experience, endorsements, and network.',
    }
  }

  // 3. Known project demo URLs or standard http(s)
  if (lower.startsWith('http://') || lower.startsWith('https://')) {
    return {
      type: 'external',
      route: trimmed,
      title: 'External Resource',
      description: 'External website link from the portfolio.',
    }
  }

  // 4. Unknown destination (shows polished 404 state)
  return {
    type: 'error',
    route: `portfolio://unknown?query=${encodeURIComponent(trimmed)}`,
    query: trimmed,
  }
}
