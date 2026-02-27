import { useState } from 'react'
import "./app.scss"
import Dock from './components/Dock'
import Nav from './components/Nav'
import Github from './components/Window/Github'
import Note from './components/Note'
import Resume from './components/Window/Resume'
import Spotify from './components/Window/Spotify'
import Cli from './components/Window/Cli'
import Calender from './components/Window/Calender'

function App() {
  // Consolidate everything into one state object
  const [windowState, setWindowState] = useState({
    github: false,
    note: false, 
    resume: false,
    spotify: false,
    cli: false,
    calender: false,
    githubMaximized: false,
    noteMaximized: false,
    resumeMaximized: false,
    spotifyMaximized: false,
    cliMaximized: false,
    calenderMaximized: false,
  })

  // Single toggle function
  const toggleMaximize = (windowName) => {
    setWindowState(prev => ({
      ...prev,
      [`${windowName}Maximized`]: !prev[`${windowName}Maximized`]
    }));
  };

   

  return (
    <main>
      <Nav />
      
      <Dock windowState={windowState} setWindowState={setWindowState} toggleMaximize={toggleMaximize} />

      {/* Passing the state and function to all windows */}
      {windowState.github && <Github windowName="github" setWindowState={setWindowState} toggleMaximize={toggleMaximize} isMaximized={windowState.githubMaximized} />}
      
      {windowState.note && <Note windowName="note" setWindowState={setWindowState} toggleMaximize={toggleMaximize} isMaximized={windowState.noteMaximized} />}
      
      {windowState.resume && <Resume windowName="resume" setWindowState={setWindowState} toggleMaximize={toggleMaximize} isMaximized={windowState.resumeMaximized} />}
      
      {windowState.spotify && <Spotify windowName="spotify" setWindowState={setWindowState} toggleMaximize={toggleMaximize} isMaximized={windowState.spotifyMaximized} />}
      
      {windowState.cli && <Cli windowName="cli" setWindowState={setWindowState} toggleMaximize={toggleMaximize} isMaximized={windowState.cliMaximized} />}

      {windowState.calender && (
        <Calender 
          windowName="calender" 
          setWindowState={setWindowState}
          toggleMaximize={toggleMaximize} 
          isMaximized={windowState.calenderMaximized}
        />
      )}
    </main>
  )
}

export default App