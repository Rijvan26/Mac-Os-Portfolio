/**
 * profileData.js
 * Centralized data layer for Developer Profile, About Me, and Resume credentials.
 * Strictly synchronized with authentic resume (Rizvan Khan, MERN Stack Developer):
 * - public/Rijvan_Resume.pdf
 * - public/Note.txt
 */

export const PROFILE = {
  name: 'Rizvan Khan',
  title: 'MERN Stack Developer',
  monogram: 'RK',
  status: 'Open to Opportunities',
  location: 'Guna, MP / Remote',
  phone: '+91-7389974179',
  email: 'khanrijvan2610@gmail.com',
  githubUrl: 'https://github.com/Rijvan26',
  linkedinUrl: 'https://www.linkedin.com/in/rijvaan-khan',
  resumePath: './Rijvan_Resume.pdf',

  // Professional summary directly from authentic resume
  summary:
    'MERN Stack Developer with hands-on experience building full-stack web applications using React.js, Node.js, Express.js, and MongoDB. Skilled in RESTful API development, authentication and authorization, database operations, Redux Toolkit, and third-party integrations. Experienced in integrating frontend and backend functionality, implementing payment workflows, and structuring modular server-side applications. Seeking a junior full-stack development role to build maintainable software and contribute to real-world engineering projects.',

  // Structured narrative communicating developer profile, stack, passion, and direction
  about: {
    developerType:
      'MERN Stack Developer with hands-on experience building full-stack web applications using React.js, Node.js, Express.js, and MongoDB.',
    technologies:
      'Skilled in RESTful API development, authentication and authorization, database operations, Redux Toolkit, RTK Query, and third-party integrations (Razorpay, ImageKit).',
    enjoyBuilding:
      'Experienced in integrating frontend and backend functionality, implementing payment workflows, media hosting pipelines, and structuring modular server-side applications.',
    learningAndInterests:
      'Seeking a junior full-stack development role to build maintainable software, optimize backend architectures, and contribute to real-world engineering projects.',
  },

  // Current focus points aligned with resume projects and continuous growth
  currentFocus: {
    building: 'Buy Me a Coffee creator support platform & RizzGram MERN social application',
    learning: 'Advanced MongoDB Aggregation Pipelines, schema indexing & Docker containerization',
    exploring: 'Modular server-side architectures, RTK Query caching & AWS deployments',
  },

  // Technical skills organized into authentic resume sections
  skills: {
    languages: {
      category: 'Programming Languages',
      icon: 'ri-code-s-slash-line',
      subtitle: 'Core Languages',
      items: [
        { name: 'JavaScript (ES6+)', level: '95%' },
        { name: 'TypeScript', level: '90%' },
      ],
    },
    frontend: {
      category: 'Frontend Development',
      icon: 'ri-layout-masonry-line',
      subtitle: 'UI, Routing & State',
      items: [
        { name: 'React.js', level: '95%' },
        { name: 'HTML5', level: '95%' },
        { name: 'CSS3', level: '90%' },
        { name: 'React Router', level: '90%' },
        { name: 'Tailwind CSS', level: '90%' },
        { name: 'Redux Toolkit', level: '90%' },
        { name: 'RTK Query', level: '85%' },
        { name: 'Responsive Web Design', level: '95%' },
      ],
    },
    backend: {
      category: 'Backend Development',
      icon: 'ri-server-line',
      subtitle: 'APIs, Services & Middleware',
      items: [
        { name: 'Node.js', level: '90%' },
        { name: 'Express.js', level: '90%' },
        { name: 'RESTful APIs', level: '95%' },
        { name: 'Middleware', level: '90%' },
        { name: 'Request Validation', level: '90%' },
        { name: 'CRUD Operations', level: '95%' },
      ],
    },
    auth: {
      category: 'Authentication & Security',
      icon: 'ri-shield-keyhole-line',
      subtitle: 'Tokens, Cookies & Protection',
      items: [
        { name: 'JWT (JSON Web Tokens)', level: '95%' },
        { name: 'Access & Refresh Tokens', level: '90%' },
        { name: 'HTTP-Only Cookies', level: '90%' },
        { name: 'Password Hashing (bcrypt)', level: '90%' },
      ],
    },
    database: {
      category: 'Database & Modeling',
      icon: 'ri-database-2-line',
      subtitle: 'NoSQL & Query Pipelines',
      items: [
        { name: 'MongoDB', level: '90%' },
        { name: 'Mongoose', level: '90%' },
        { name: 'Schema Design', level: '90%' },
        { name: 'Indexing', level: '85%' },
        { name: 'Aggregation Pipeline', level: '85%' },
      ],
    },
    integrations: {
      category: 'Third-Party Integrations',
      icon: 'ri-plug-line',
      subtitle: 'Payments & Media Hosting',
      items: [
        { name: 'Razorpay', level: '90%' },
        { name: 'ImageKit', level: '90%' },
      ],
    },
    tools: {
      category: 'Tools & Platforms',
      icon: 'ri-tools-line',
      subtitle: 'DevOps & Deployment',
      items: [
        { name: 'Git', level: '90%' },
        { name: 'GitHub', level: '90%' },
        { name: 'Postman', level: '95%' },
        { name: 'Docker', level: '80%' },
        { name: 'AWS', level: '80%' },
        { name: 'Vercel', level: '90%' },
        { name: 'Render', level: '90%' },
      ],
    },
  },

  // Authentic projects directly from resume
  projects: [
    {
      name: 'Buy Me a Coffee',
      tagline: 'Creator Support Platform',
      year: '2026',
      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Redux Toolkit',
        'RTK Query',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Razorpay',
      ],
      highlights: [
        'Developed a full-stack creator-support platform with public creator profiles and a guest contribution flow, allowing visitors to support creators without creating accounts.',
        'Implemented access and refresh token authentication, protected routes, and HTTP-only refresh-token cookies; organized backend logic into routes, controllers, data-access modules, models, middleware, and validation utilities.',
        'Integrated Razorpay order creation, payment verification, and webhook processing, connecting payment events with backend workflows and using RTK Query for frontend API communication.',
      ],
    },
    {
      name: 'RizzGram',
      tagline: 'MERN Social Media Application',
      year: '2026',
      liveUrl: 'https://rizzzgram.onrender.com/',
      technologies: [
        'MongoDB',
        'Express.js',
        'React.js',
        'Node.js',
        'JavaScript',
        'JWT',
        'bcrypt',
        'ImageKit',
      ],
      highlights: [
        'Built a full-stack social media application inspired by Instagram, connecting reusable React components with backend APIs and MongoDB.',
        'Implemented JWT-based authentication and bcrypt password hashing to support user authentication and protected application features.',
        'Integrated ImageKit for image uploads and media hosting, connecting uploaded assets with application workflows through frontend and backend functionality.',
      ],
    },
    {
      name: 'QuizApp',
      tagline: 'Custom React-Inspired Framework',
      year: '2026',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Custom UI Framework'],
      highlights: [
        'Built a quiz application using a custom React-inspired framework, applying its own abstractions to develop an interactive user interface.',
        'Organized quiz screens into reusable components and implemented question presentation and user interactions using the framework’s supported features.',
        'Applied the framework to a practical application to evaluate its component rendering and interactive UI capabilities.',
      ],
    },
  ],

  // Authentic experience from resume
  experience: [
    {
      period: 'April 2026',
      role: 'Full-Stack Developer',
      company: 'Schema Slayers Hackathon',
      type: 'Six-Member Team | Fourth-Place Finish',
      achievements: [
        'Collaborated on Schema Slayers, a visual backend flow system designed to represent backend structures and workflows through a visual interface.',
        'Contributed to full-stack feature integration, connecting frontend interactions with backend functionality and coordinating communication between different application components.',
        'Worked on edge-case handling, feature testing, and integration debugging to address unexpected inputs and improve consistency across connected application workflows.',
        'Collaborated with five teammates to integrate and deliver the project, securing fourth place in the hackathon.',
      ],
    },
  ],

  // Academic Education
  education: [
    {
      institution: 'P.G. College, Guna',
      degree: 'Bachelor of Arts (B.A.)',
      score: 'Graduated: 2026',
      period: 'Graduated: 2026',
    },
  ],

  // Certifications from resume
  certifications: [
    {
      title: 'Full Stack Development',
      issuer: 'Sheryians Coding School',
      status: 'Verified',
      icon: 'ri-award-line',
    },
    {
      title: 'Data Structures and Algorithms (DSA)',
      issuer: 'Sheryians Coding School',
      status: 'Verified',
      icon: 'ri-code-box-line',
    },
  ],

  // Achievements & Hackathons
  achievements: [
    {
      rank: 'Fourth-Place Finish',
      title: 'Schema Slayers Hackathon',
      project: 'Visual Backend Flow System (Six-Member Team)',
      prize: 'Full-Stack Feature Integration & Edge-Case Debugging',
    },
  ],
}
