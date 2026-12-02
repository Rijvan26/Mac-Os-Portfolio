import React, { useRef, useEffect, useMemo } from 'react'
import Terminal from 'react-console-emulator'
import Macwindow from './Macwindow'
import './cli.scss'

const Cli = ({ windowName, setWindowState, toggleMaximize, isMaximized, bringToFront, ...rest }) => {
  const terminalRef = useRef(null)
  const containerRef = useRef(null)
  const openAppRef = useRef(null)

  // Unified window manager dispatcher: preserves single source of truth
  const openAppWindow = (appId) => {
    if (setWindowState) {
      setWindowState((prev) => ({
        ...prev,
        [appId]: true,
        [`${appId}Minimized`]: false,
      }))
    }
    if (bringToFront) {
      bringToFront(appId)
    }
  }

  useEffect(() => {
    openAppRef.current = openAppWindow
  })

  // Command Registry (memoized to prevent duplicate terminal updates)
  const commands = useMemo(() => ({
    help: {
      description: 'Show list of available commands.',
      usage: 'help',
      fn: () => (
        <div className="terminal-help">
          <div className="terminal-section-title">Available commands:</div>
          <div className="terminal-help-table">
            <div className="help-entry"><span className="help-keyword">about</span><span className="help-meaning">About me and this portfolio</span></div>
            <div className="help-entry"><span className="help-keyword">skills</span><span className="help-meaning">Technical stack and competencies</span></div>
            <div className="help-entry"><span className="help-keyword">projects</span><span className="help-meaning">View featured development projects</span></div>
            <div className="help-entry"><span className="help-keyword">browser</span><span className="help-meaning">Open portfolio Safari browser</span></div>
            <div className="help-entry"><span className="help-keyword">open &lt;app&gt;</span><span className="help-meaning">Open project or app (e.g. open resolver, open resume, open browser)</span></div>
            <div className="help-entry"><span className="help-keyword">experience</span><span className="help-meaning">Work history and education</span></div>
            <div className="help-entry"><span className="help-keyword">resume</span><span className="help-meaning">Open interactive resume window</span></div>
            <div className="help-entry"><span className="help-keyword">contact</span><span className="help-meaning">Contact information</span></div>
            <div className="help-entry"><span className="help-keyword">whoami</span><span className="help-meaning">Developer profile summary</span></div>
            <div className="help-entry"><span className="help-keyword">github</span><span className="help-meaning">Open GitHub profile in new tab</span></div>
            <div className="help-entry"><span className="help-keyword">linkedin</span><span className="help-meaning">Open LinkedIn profile in new tab</span></div>
            <div className="help-entry"><span className="help-keyword">date</span><span className="help-meaning">Current system date & time</span></div>
            <div className="help-entry"><span className="help-keyword">clear</span><span className="help-meaning">Clear terminal screen</span></div>
            <div className="help-entry"><span className="help-keyword">pwd</span><span className="help-meaning">Print working directory</span></div>
            <div className="help-entry"><span className="help-keyword">ls</span><span className="help-meaning">List directory contents</span></div>
            <div className="help-entry"><span className="help-keyword">echo</span><span className="help-meaning">Echo text string</span></div>
          </div>
        </div>
      ),
    },

    whoami: {
      description: 'Display developer profile information.',
      usage: 'whoami',
      fn: () => (
        <div className="terminal-whoami">
          <div className="whoami-name">Rizvan Khan</div>
          <div className="whoami-title">MERN Stack Developer</div>
          <div className="whoami-stack">React.js • Node.js • Express.js • MongoDB • TypeScript • Redux Toolkit • RTK Query</div>
          <div className="whoami-meta">
            <span>Location: Guna, MP / Remote</span>
            <span>Status: Open to Opportunities</span>
            <span>Contact: +91-7389974179 | khanrijvan2610@gmail.com</span>
          </div>
        </div>
      ),
    },

    about: {
      description: 'About this interactive portfolio OS.',
      usage: 'about',
      fn: () => (
        <div className="terminal-about">
          <div className="terminal-section-title">About Me</div>
          <p>
            MERN Stack Developer with hands-on experience building full-stack web applications using React.js, Node.js, Express.js, and MongoDB.
          </p>
          <p style={{ marginTop: '6px' }}>
            Skilled in RESTful API development, authentication and authorization, database operations, Redux Toolkit, and third-party integrations (Razorpay, ImageKit). Experienced in integrating frontend and backend functionality, implementing payment workflows, and structuring modular server-side applications.
          </p>
          <div className="terminal-hint" style={{ marginTop: '8px' }}>
            Tip: Type <span className="terminal-code">open notes</span> to view my complete profile configuration.
          </div>
        </div>
      ),
    },

    skills: {
      description: 'View technical skills and stack.',
      usage: 'skills',
      fn: () => (
        <div className="terminal-skills">
          <div className="terminal-section-title">Technical Skills & Core Stack</div>
          <div className="skill-row">
            <span className="skill-cat">Languages:</span>
            <span className="skill-items">JavaScript, TypeScript</span>
          </div>
          <div className="skill-row">
            <span className="skill-cat">Frontend:</span>
            <span className="skill-items">React, React Router, Redux Toolkit, RTK Query, Tailwind CSS, HTML5, SCSS, CSS3, ShadCN</span>
          </div>
          <div className="skill-row">
            <span className="skill-cat">Backend:</span>
            <span className="skill-items">Node.js, Express.js, REST APIs, JWT, bcrypt, middleware, API validation, BullMQ</span>
          </div>
          <div className="skill-row">
            <span className="skill-cat">Database:</span>
            <span className="skill-items">MongoDB, Mongoose, Redis</span>
          </div>
          <div className="skill-row">
            <span className="skill-cat">Tools & Integrations:</span>
            <span className="skill-items">Git, GitHub, Postman, Docker, Razorpay, Socket.IO, Gemini API, Groq API</span>
          </div>
        </div>
      ),
    },

    projects: {
      description: 'List featured development projects.',
      usage: 'projects',
      fn: () => (
        <div className="terminal-projects">
          <div className="terminal-section-title">Projects (from Resume)</div>
          <div className="project-grid">
            <div className="project-item">
              <span className="project-num">01</span>
              <div className="project-details">
                <span className="project-title">Resolver <span style={{ color: '#34c759', fontSize: '11px', fontWeight: 600 }}>• [Live Demo]</span></span>
                <span className="project-desc">AI-powered multi-tenant incident management platform (https://resolver-orcin.vercel.app/dashboard)</span>
              </div>
            </div>
            <div className="project-item">
              <span className="project-num">02</span>
              <div className="project-details">
                <span className="project-title">SupportMe <span style={{ color: '#34c759', fontSize: '11px', fontWeight: 600 }}>• [Live Demo]</span></span>
                <span className="project-desc">Creator support platform with UPI & Razorpay payouts (https://support-me000.vercel.app/dashboard)</span>
              </div>
            </div>
            <div className="project-item">
              <span className="project-num">03</span>
              <div className="project-details">
                <span className="project-title">Intelexx AI <span style={{ opacity: 0.6, fontSize: '11px' }}>• (GitHub Only)</span></span>
                <span className="project-desc">Real-time AI search assistant inspired by Perplexity AI (https://github.com/Rijvan26/intelexx-ai)</span>
              </div>
            </div>
          </div>
          <div className="terminal-hint" style={{ marginTop: '10px' }}>
            Type: <span className="terminal-code">open projects</span> or <span className="terminal-code">open resume</span>
          </div>
        </div>
      ),
    },

    open: {
      description: 'Open a project or application window.',
      usage: 'open <target>  (e.g. open resolver, open supportme, open resume, open settings)',
      fn: (target) => {
        if (!target) {
          return (
            <div className="terminal-error-output">
              Usage: open &lt;project|app&gt;
              <br />
              Examples: open resolver, open supportme, open intelexx, open resume, open settings
            </div>
          )
        }

        const t = target.toLowerCase().trim()

        const projectAliases = {
          resolver: 'Resolver',
          supportme: 'SupportMe',
          support: 'SupportMe',
          intelx: 'Intelexx AI',
          intelexx: 'Intelexx AI',
          ai: 'Intelexx AI',
          projects: 'Projects Application',
          github: 'Projects Application',
        }

        if (projectAliases[t]) {
          openAppRef.current?.('github')
          return (
            <div className="terminal-success-output">
              Opening Projects window: <strong>{projectAliases[t]}</strong>...
            </div>
          )
        }

        if (t === 'resume' || t === 'cv') {
          openAppRef.current?.('resume')
          return (
            <div className="terminal-success-output">
              Opening Resume application...
            </div>
          )
        }

        if (t === 'settings' || t === 'preferences') {
          openAppRef.current?.('settings')
          return (
            <div className="terminal-success-output">
              Opening System Settings...
            </div>
          )
        }

        if (t === 'note' || t === 'notes' || t === 'about' || t === 'aboutme' || t === 'about-me' || t === 'skills') {
          openAppRef.current?.('note')
          return (
            <div className="terminal-success-output">
              Opening About Me...
            </div>
          )
        }

        if (t === 'spotify' || t === 'music') {
          openAppRef.current?.('spotify')
          return (
            <div className="terminal-success-output">
              Opening Spotify player...
            </div>
          )
        }

        if (t === 'snake' || t === 'game' || t === 'snakegame') {
          openAppRef.current?.('snake')
          return (
            <div className="terminal-success-output">
              Opening Snake Game...
            </div>
          )
        }

        if (t === 'calendar' || t === 'calender') {
          openAppRef.current?.('calender')
          return (
            <div className="terminal-success-output">
              Opening Calendar...
            </div>
          )
        }

        if (t === 'browser' || t === 'safari' || t === 'web' || t === 'internet') {
          openAppRef.current?.('browser')
          return (
            <div className="terminal-success-output">
              Opening Safari Browser...
            </div>
          )
        }

        if (t === 'terminal' || t === 'cli') {
          return (
            <div className="terminal-info-output">
              Terminal is already active and focused.
            </div>
          )
        }

        return (
          <div className="terminal-error-output">
            Target '{target}' not recognized.
            <br />
            Available projects: resolver, supportme, intelexx, projects
            <br />
            Available apps: browser, resume, settings, aboutme, spotify, snake, calendar
          </div>
        )
      },
    },

    snake: {
      description: 'Launch the Snake Game application.',
      usage: 'snake',
      fn: () => {
        openAppRef.current?.('snake')
        return (
          <div className="terminal-success-output">
            Launching Snake Game...
          </div>
        )
      },
    },

    'snake game': {
      description: 'Launch the Snake Game application.',
      usage: 'snake game',
      fn: () => {
        openAppRef.current?.('snake')
        return (
          <div className="terminal-success-output">
            Launching Snake Game...
          </div>
        )
      },
    },

    browser: {
      description: 'Open portfolio Safari browser.',
      usage: 'browser',
      fn: () => {
        openAppRef.current?.('browser')
        return (
          <div className="terminal-success-output">
            Opening Safari Browser navigation hub...
          </div>
        )
      },
    },

    resume: {
      description: 'Open interactive Resume window.',
      usage: 'resume',
      fn: () => {
        openAppRef.current?.('resume')
        return (
          <div className="terminal-success-output">
            Opening Resume window...
          </div>
        )
      },
    },

    experience: {
      description: 'View achievements, education, and certifications.',
      usage: 'experience',
      fn: () => (
        <div className="terminal-experience">
          <div className="terminal-section-title">Achievements</div>
          <div className="exp-card">
            <div className="exp-top">
              <span className="exp-role">Fullstack Developer & Tester – 4th Place at Hackathon Project</span>
              <span className="exp-org">Team Collaboration Project · React.js, Node.js, MongoDB, ReactFlow, Gemini API, Monaco Editor</span>
              <span className="exp-time">June 2026</span>
            </div>
            <div className="exp-bullet">• Collaborated with a team to build a Backend visualization web application during a hackathon using React window library</div>
            <div className="exp-bullet">• Tested features, identified bugs and edge cases, and improved functionality and presented it as a live demo</div>
          </div>

          <div className="terminal-section-title" style={{ marginTop: '12px' }}>Education</div>
          <div className="exp-card">
            <div className="exp-bullet">• <strong>P.G. College, Guna</strong> — B.A. (Arts) (Graduated: 2026)</div>
          </div>

          <div className="terminal-section-title" style={{ marginTop: '12px' }}>Certifications</div>
          <div className="exp-card">
            <div className="exp-bullet">• <strong>KODR Bootcamp: Full Stack Development and Data Structures & Algorithms</strong> — Sheryians Coding School</div>
          </div>
        </div>
      ),
    },

    contact: {
      description: 'Display contact information.',
      usage: 'contact',
      fn: () => (
        <div className="terminal-contact">
          <div className="terminal-section-title">Contact Information</div>
          <div className="contact-item">
            <span className="contact-type">Email:</span>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=khanrijvan2610@gmail.com&su=The%20message%20from%20portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-anchor"
            >
              khanrijvan2610@gmail.com
            </a>
          </div>
          <div className="contact-item">
            <span className="contact-type">Phone:</span>
            <span className="contact-val" style={{ color: '#fff' }}>+91-7389974179</span>
          </div>
          <div className="contact-item">
            <span className="contact-type">GitHub:</span>
            <a href="https://github.com/Rijvan26" target="_blank" rel="noopener noreferrer" className="contact-anchor">
              https://github.com/Rijvan26
            </a>
          </div>
          <div className="contact-item">
            <span className="contact-type">LinkedIn:</span>
            <a href="https://www.linkedin.com/in/rijvaan-khan" target="_blank" rel="noopener noreferrer" className="contact-anchor">
              www.linkedin.com/in/rijvaan-khan
            </a>
          </div>
        </div>
      ),
    },

    github: {
      description: 'Open GitHub profile in new tab.',
      usage: 'github',
      fn: () => {
        window.open('https://github.com/Rijvan26', '_blank')
        return (
          <div className="terminal-success-output">
            Opening GitHub profile (https://github.com/Rijvan26)...
          </div>
        )
      },
    },

    linkedin: {
      description: 'Open LinkedIn profile in new tab.',
      usage: 'linkedin',
      fn: () => {
        window.open('https://www.linkedin.com/in/rijvaan-khan', '_blank')
        return (
          <div className="terminal-success-output">
            Opening LinkedIn profile (www.linkedin.com/in/rijvaan-khan)...
          </div>
        )
      },
    },

    clear: {
      description: 'Clear terminal screen.',
      usage: 'clear',
      fn: () => {
        terminalRef.current?.clearStdout()
        return null
      },
    },

    date: {
      description: 'Display current date and time.',
      usage: 'date',
      fn: () => (
        <span className="terminal-date">{new Date().toString()}</span>
      ),
    },

    pwd: {
      description: 'Print working directory.',
      usage: 'pwd',
      fn: () => '/Users/rijvan/portfolio',
    },

    ls: {
      description: 'List directory contents.',
      usage: 'ls [path]',
      fn: (path) => {
        if (path) {
          return `Contents of ${path}:\n  README.md   profile.config.ts   Rijvan_Khan_Resume.pdf`
        }
        return (
          <div className="terminal-ls">
            <span className="ls-dir">Projects/</span>
            <span className="ls-dir">Settings/</span>
            <span className="ls-file">About.ts</span>
            <span className="ls-file">Experience.md</span>
            <span className="ls-file">Rijvan_Khan_Resume.pdf</span>
            <span className="ls-file">Skills.json</span>
          </div>
        )
      },
    },

    echo: {
      description: 'Echo a passed string.',
      usage: 'echo <string>',
      fn: (...args) => args.join(' '),
    },
  }), [])

  // Tab Completion
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleKeyDownCapture = (e) => {
      if (e.key === 'Tab') {
        e.preventDefault()
        e.stopPropagation()

        const input = container.querySelector('input')
        if (!input) return

        const val = input.value.trim().toLowerCase()
        if (!val) return

        // 1. Check if user is typing "open <target>"
        if (val.startsWith('open ')) {
          const sub = val.replace('open ', '').trim()
          const openTargets = [
            'resolver',
            'supportme',
            'intelexx',
            'projects',
            'resume',
            'settings',
            'aboutme',
            'notes',
            'spotify',
            'snake',
            'calendar',
          ]
          const match = openTargets.find((t) => t.startsWith(sub))
          if (match) {
            input.value = `open ${match}`
            input.dispatchEvent(new Event('input', { bubbles: true }))
          }
          return
        }

        // 2. Check general commands
        const cmdNames = Object.keys(commands)
        const match = cmdNames.find((c) => c.startsWith(val))
        if (match) {
          input.value = match + (match === 'open' ? ' ' : '')
          input.dispatchEvent(new Event('input', { bubbles: true }))
        }
      }
    }

    container.addEventListener('keydown', handleKeyDownCapture, true)
    return () => container.removeEventListener('keydown', handleKeyDownCapture, true)
  }, [commands])

  const welcomeMessage = `Last login: ${new Date().toDateString()} on ttys001

Rijvan's Mac Terminal (zsh)
Type "help" to see available commands.
`

  return (
    <Macwindow 
      windowName={windowName} 
      setWindowState={setWindowState} 
      toggleMaximize={toggleMaximize} 
      isMaximized={isMaximized} 
      bringToFront={bringToFront}
      width="38rem"
      height="26rem"
      {...rest}
    >
      <div className="cli-window" ref={containerRef}>
        <Terminal
          ref={terminalRef}
          commands={commands}
          noDefaults={true}
          welcomeMessage={welcomeMessage}
          errorText={'command not found: [command]\nType "help" to see available commands.'}
          promptLabel={'rijvan@portfolio ~ %'}
          autoFocus={true}
          contentStyle={{
            color: 'var(--terminal-text)',
            padding: '12px 16px 24px 16px',
            fontSize: '13px',
            lineHeight: '1.55',
            fontFamily: 'inherit',
          }}
          messageStyle={{
            color: 'var(--terminal-text)',
            lineHeight: '1.55',
          }}
          promptLabelStyle={{
            flexShrink: 0,
            whiteSpace: 'nowrap',
            paddingRight: '8px',
            color: 'var(--terminal-prompt)',
            fontWeight: 600,
          }}
          inputStyle={{
            flexGrow: 1,
            width: '100%',
            outline: 'none',
            color: 'var(--terminal-text)',
            fontFamily: 'inherit',
            fontSize: 'inherit',
          }}
          style={{
            background: 'transparent',
            minHeight: '100%',
            color: 'var(--terminal-text)',
            fontFamily: '"SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
          }}
        />
      </div>
    </Macwindow>
  )
}

export default Cli
