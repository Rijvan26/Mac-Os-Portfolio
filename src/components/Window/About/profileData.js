/**
 * profileData.js
 * Centralized data layer for Developer Profile, About Me, and Resume credentials.
 * Strictly synchronized with current resume (Rijvan Khan, MERN Stack Developer):
 * - public/Rijvan_Khan_Resume.pdf / public/Rijvaan_Khan_Resume.pdf
 * - public/Note.txt
 */

export const PROFILE = {
  name: 'Rijvan Khan',
  title: 'MERN Stack Developer',
  monogram: 'RK',
  status: 'Open to Opportunities',
  location: 'Guna, MP / Remote',
  phone: '+91-7389974179',
  email: 'khanrijvan2610@gmail.com',
  githubUrl: 'https://github.com/Rijvan26',
  linkedinUrl: 'https://www.linkedin.com/in/rijvaan-khan-8884291b7',
  resumePath: './Rijvan_Khan_Resume.pdf',

  // Professional summary directly from current resume
  summary:
    'Full-Stack MERN Developer who builds and deploys production-style web applications with React, TypeScript, Node.js, Express, and MongoDB. Experienced in REST API design, secure authentication (JWT, Google OAuth), payment integration, automated testing. Shipped three full-stack products: an incident management platform, a creator-support platform, and an AI search assistant.',

  // Structured narrative communicating developer profile, stack, passion, and direction
  about: {
    developerType:
      'Full-Stack MERN Developer who builds and deploys production-style web applications with React, TypeScript, Node.js, Express, and MongoDB.',
    technologies:
      'Experienced in REST API design, secure authentication (JWT, Google OAuth), payment integration, automated testing, and resilient system design.',
    enjoyBuilding:
      'Shipped three full-stack products: an incident management platform (Resolver), a creator-support platform (SupportMe), and an AI search assistant (Intelexx AI).',
    learningAndInterests:
      'Built a backend visualization web application placing 4th in a hackathon (June 2026) and completed KODR Bootcamp: Full Stack Development and DSA at Sheryians Coding School.',
  },

  // Current focus points aligned with resume projects and continuous growth
  currentFocus: {
    building: 'Resolver AI-powered incident management platform & SupportMe creator support platform',
    learning: 'High-throughput stream processing, Redis/BullMQ queues & LLM security guardrails',
    exploring: 'Fail-open system resilience, rules engines & interactive backend visualization tools',
  },

  // Technical skills organized into exact resume sections
  skills: {
    languages: {
      category: 'Languages',
      icon: 'ri-code-s-slash-line',
      subtitle: 'Core Languages',
      items: [
        { name: 'JavaScript' },
        { name: 'TypeScript' },
      ],
    },
    frontend: {
      category: 'Frontend',
      icon: 'ri-layout-masonry-line',
      subtitle: 'UI, Routing & State',
      items: [
        { name: 'React' },
        { name: 'React Router' },
        { name: 'Redux Toolkit' },
        { name: 'RTK Query' },
        { name: 'Tailwind CSS' },
        { name: 'HTML5' },
        { name: 'SCSS' },
        { name: 'CSS3' },
        { name: 'ShadCN' },
      ],
    },
    backend: {
      category: 'Backend',
      icon: 'ri-server-line',
      subtitle: 'APIs, Services & Architecture',
      items: [
        { name: 'Node.js' },
        { name: 'Express.js' },
        { name: 'REST APIs' },
        { name: 'JWT' },
        { name: 'bcrypt' },
        { name: 'middleware' },
        { name: 'API validation' },
        { name: 'BullMQ' },
      ],
    },
    database: {
      category: 'Database',
      icon: 'ri-database-2-line',
      subtitle: 'Storage & Caching',
      items: [
        { name: 'MongoDB' },
        { name: 'Mongoose' },
        { name: 'Redis' },
      ],
    },
    tools: {
      category: 'Tools & Integrations',
      icon: 'ri-tools-line',
      subtitle: 'DevOps, Payments & APIs',
      items: [
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'Postman' },
        { name: 'Docker' },
        { name: 'Razorpay' },
        { name: 'Socket.IO' },
        { name: 'Gemini API' },
        { name: 'Groq API' },
      ],
    },
  },

  // Featured projects directly from current resume
  projects: [
    {
      name: 'Resolver',
      tagline: 'AI-Powered Incident Management Platform',
      year: '2026',
      liveUrl: 'https://resolver-orcin.vercel.app/dashboard',
      technologies: [
        'React.js',
        'TypeScript',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Mongoose',
        'Redis',
        'Zod',
        'Vitest',
      ],
      highlights: [
        'Built a multi-tenant incident management platform where AI only suggests and humans make the final decision, with an operations dashboard for incident trends, severity breakdown, and team workloads.',
        'Engineered an in-memory rules engine for incident triage with 1.0 µs median latency (p99: 6.2 µs) and 100% decision accuracy over 100,000 evaluations in local benchmarks.',
        'Designed a fail-open architecture and tested it against 6 failure scenarios (Redis outage, AI provider down, embedding failure); incident creation and alert ingestion stayed at 100% success, with 8.7 s recovery after a broker restart.',
        'Built an alert deduplication and clustering engine that grouped 30 noisy alerts into 8 incidents (73% reduction) during a burst test.',
        'Hardened the LLM layer with a tool allowlist, Zod schema validation, PII/secret redaction, and human-in-the-loop approval; blocked all 10 adversarial test cases (prompt injection, jailbreak, privilege escalation).',
        'Implemented Google OAuth 2.0 (PKCE) and email/password login, HttpOnly refresh-token rotation with reuse detection, RBAC, and organization-scoped data isolation; backed by 448 passing automated tests across 34 suites.',
      ],
    },
    {
      name: 'SupportMe',
      tagline: 'Creator Support Platform',
      year: '2026',
      liveUrl: 'https://support-me000.vercel.app/dashboard',
      technologies: [
        'React.js',
        'TypeScript',
        'Tailwind CSS',
        'Redux Toolkit',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Razorpay',
      ],
      highlights: [
        'Built a full-stack platform where creators get a public profile page and accept UPI and card contributions from supporters through a guest checkout flow.',
        'Integrated Razorpay for payments and payouts, with a creator dashboard showing total received, supporters, cups bought, and milestone progress.',
        'Implemented shareable creator links, profile settings, verified badges, and support tiers; managed state with Redux Toolkit and typed components with TypeScript.',
      ],
    },
    {
      name: 'Intelexx AI',
      tagline: 'Real-Time AI Search Assistant',
      year: '2026',
      technologies: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Gemini API',
        'Tavily API',
        'Tailwind CSS',
        'JWT',
        'Nodemailer',
      ],
      highlights: [
        'Built a full-stack AI search assistant inspired by Perplexity AI that answers natural language questions with real-time web information using the Gemini API and Tavily search.',
        'Implemented JWT authentication with registration, login, protected routes, and Nodemailer-based OTP email verification.',
        'Developed responsive chat interfaces with conversation history, markdown rendering, typing indicators, and prompt suggestions; designed backend APIs for AI requests and chat session persistence.',
      ],
    },
  ],

  // Hackathon achievement & team collaboration experience from current resume
  experience: [
    {
      period: 'June 2026',
      role: 'Fullstack Developer & Tester – 4th Place at Hackathon Project',
      company: 'Hackathon Project',
      type: 'Team Collaboration Project | React.js, Node.js, MongoDB, ReactFlow, Gemini API, Monaco Editor',
      achievements: [
        'Collaborated with a team to build a Backend visualization web application during a hackathon using React window library.',
        'Tested features, identified bugs and edge cases, and improved functionality and presented it as a live demo.',
      ],
    },
  ],

  // Achievements section for About Timeline & Browser Resume view
  achievements: [
    {
      title: 'Fullstack Developer & Tester – 4th Place at Hackathon Project',
      rank: '4th Place · June 2026',
      project: 'Team Collaboration Project | React.js, Node.js, MongoDB, ReactFlow, Gemini API, Monaco Editor',
      prize: 'Backend visualization web app built with React window library & presented in live demo',
      period: 'June 2026',
      highlights: [
        'Collaborated with a team to build a Backend visualization web application during a hackathon using React window library.',
        'Tested features, identified bugs and edge cases, and improved functionality and presented it as a live demo.',
      ],
    },
  ],

  // Academic Education directly from current resume
  education: [
    {
      institution: 'P.G. College, Guna',
      degree: 'B.A. (Arts)',
      score: 'Graduated: 2026',
      period: 'Graduated: 2026',
    },
  ],

  // Certifications directly from current resume
  certifications: [
    {
      title: 'KODR Bootcamp: Full Stack Development and Data Structures & Algorithms',
      issuer: 'Sheryians Coding School',
      status: 'Certified',
    },
  ],
}
