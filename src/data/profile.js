import { PROFILE } from '../components/Window/About/profileData'

export const HERO_PROFILE = {
  availabilityText: 'Available for work',
  welcomeLabel: '> WHOAMI',
  title: 'Rijvan Khan',
  roleTag: 'FULL STACK DEVELOPER',
  intro: 'I build projects to make complex things easier and solve real problems.',
  resumeUrl: '/Rijvaan_Khan_Resume.pdf',
  resumeFilename: 'Rijvaan_Khan_Resume.pdf',
  stats: [
    { value: '3', label: 'shipped products' },
    { value: '448', label: 'automated tests' },
    { value: 'MERN + TS', label: 'stack' },
  ],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: PROFILE.githubUrl,
      icon: 'ri-github-fill',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: PROFILE.linkedinUrl,
      icon: 'ri-linkedin-fill',
    },
    {
      id: 'email',
      label: 'Email',
      href: `mailto:${PROFILE.email}`,
      icon: 'ri-mail-line',
    },
  ],
}
