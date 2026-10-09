/**
 * profileData.js
 * Centralized data layer for the About / Developer Profile application.
 * All information is strictly synchronized with the user's authentic resume (Rijvan Khan, MERN Stack Developer):
 * - public/resume.pdf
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
  linkedinUrl: 'https://linkedin.com/in/rijvaan-khan-8884291b7',
  resumePath: './resume.pdf',

  // Communicates role, technologies, passion, and current direction from resume
  about: {
    developerType:
      'Full-Stack MERN Developer with experience building and deploying scalable web applications using React, Node.js, Express, and MongoDB.',
    technologies:
      'Strong understanding of JavaScript, RESTful APIs, JWT Authentication, and modern database design with MongoDB and Mongoose.',
    enjoyBuilding:
      'Passionate about crafting responsive web applications, real-time AI-powered search engines, and interactive macOS-inspired desktop interfaces.',
    learningAndInterests:
      'Constantly seeking opportunities to contribute to impactful software products, integrate advanced AI models, and grow as a full-stack engineer.',
  },

  // Current focus points reflecting resume projects & direction
  currentFocus: {
    building: 'Intelexx AI Real-Time Search Assistant & robust MERN stack applications',
    learning: 'Advanced AI model integration with Tavily and real-time query handling',
    exploring: 'High-throughput cloud deployment workflows with Vercel and Render',
  },

  // Grouped into Frontend, Backend, Database, and Tools & Platforms matching Resume
  skills: {
    frontend: {
      category: 'Frontend',
      icon: 'ri-layout-masonry-line',
      subtitle: 'UI, State & Components',
      items: [
        { name: 'React.js', level: '95%' },
        { name: 'JavaScript', level: '90%' },
        { name: 'Tailwind CSS', level: '90%' },
        { name: 'Redux Toolkit', level: '85%' },
        { name: 'HTML5 & CSS3', level: '95%' },
        { name: 'React Router', level: '90%' },
      ],
    },
    backend: {
      category: 'Backend',
      icon: 'ri-server-line',
      subtitle: 'APIs, Services & Auth',
      items: [
        { name: 'Node.js', level: '90%' },
        { name: 'Express.js', level: '90%' },
        { name: 'RESTful APIs', level: '95%' },
        { name: 'JWT Authentication', level: '90%' },
        { name: 'Nodemailer OTP', level: '85%' },
      ],
    },
    database: {
      category: 'Database',
      icon: 'ri-database-2-line',
      subtitle: 'NoSQL & Data Modeling',
      items: [
        { name: 'MongoDB', level: '90%' },
        { name: 'Mongoose', level: '90%' },
      ],
    },
    tools: {
      category: 'Tools & Platforms',
      icon: 'ri-tools-line',
      subtitle: 'DevOps, Testing & Deployment',
      items: [
        { name: 'Git & GitHub', level: '90%' },
        { name: 'VS Code', level: '95%' },
        { name: 'Postman', level: '90%' },
        { name: 'Vercel', level: '85%' },
        { name: 'Render', level: '85%' },
      ],
    },
  },

  // Timeline of factual career milestones from resume
  experience: [
    {
      period: 'April 2026',
      role: 'Frontend Developer & Tester',
      company: 'Hackathon Project — Team Collaboration',
      type: 'Team Collaboration',
      achievements: [
        'Collaborated with a team to develop a responsive web application during a hackathon event.',
        'Built reusable and user-friendly frontend components using React.js and modern JavaScript.',
        'Tested application features, identified UI bugs, and helped improve overall usability and responsiveness.',
      ],
    },
  ],

  // Academic degrees from resume
  education: [
    {
      institution: 'P.G College, Guna',
      degree: 'B.A Arts',
      score: 'Graduated: 2026',
      period: 'Undergraduate Degree',
    },
  ],

  // Hackathons & notable projects
  achievements: [
    {
      rank: 'April 2026',
      title: 'Hackathon Project Collaboration',
      project: 'Responsive Web Application (React.js, JavaScript, GitHub)',
      prize: 'Frontend & UI Testing Contribution',
    },
  ],
}
