import React from 'react'
import Terminal from 'react-console-emulator'
import Macwindow from './Macwindow'
import './cli.scss'

const commands = {
  echo: {
    description: 'Echo a passed string.',
    usage: 'echo <string>',
    fn: (...args) => args.join(' ')
  },
 
  pwd: {
    description: 'Print working directory.',
    usage: 'pwd',
    fn: () => '/home/user/projects'
  },
  ls: {
    description: 'List directory contents.',
    usage: 'ls [path]',
    fn: (path) =>
      path
        ? `Contents of ${path}:\n  file1.js\n  file2.jsx\n  folder/`
        : '.\n..\nDesktop\nDocuments\nDownloads\nProjects'
  },
  whoami: {
    description: 'Display current user.',
    usage: 'whoami',
    fn: () => <span className="username"> Rijvaan~Khan</span>
  },
  date: {
    description: 'Display current date and time.',
    usage: 'date', 
    fn: () => <span className='dateterminal'>{new Date().toString()}</span>
  },

  about: {
    description: 'About this portfolio.',
    usage: 'about',
    fn: () =>{
      return (
         <span className='aboutTerminal'>
      Welcome to my interactive portfolio!
      A macOS-styled React app showcasing my projects and skills.
    </span>
      )
    }
  },
projects: {
  description: 'List featured projects.',
  usage: 'projects',
  fn: () => {
    const list = [
      "E-Commerce Store",
      "Real-Time Chat App",
      "Movie Streaming UI",
      "Admin Dashboard",
      "AI Image Generator",
      "Blog Platform",
      " Music Player",
      "Weather App",
      "Task Manager",
      "Food Delivery UI"
    ];

    return (
      <div className="projectsTermi">
        {list.map((item, index) => (
          <div key={index}>{item}</div>
        ))}
      </div>
    );
  }


  },
  contact: {
    description: 'Display contact information.',
    usage: 'contact',
    fn: () => {
      return (
         <div>
          <span className='github'>🐱 <a href="https://github.com/linuswillner/react-console-emulator/blob/HEAD/docs/CONFIG.md">Github link</a></span><br />
          <span className='Emai'> 📧Email: Khanrijvan2604@gmail.com</span> <br />
          <span className='linkdin'>[in] Linkedin <a href="https://github.com/linuswillner/react-console-emulator/blob/HEAD/docs/CONFIG.md">Linkedin link</a></span><br />


        {/* {
      'GitHub : https://github.com/rijvaan\nEmail: rijvaan@example.com\nLinkedIn: https://linkedin.com/in/rijvaan'

        } */}
      </div>
      )
    }
      
    
    
     
    
    }
}

const Cli = ({windowName, setWindowState , toggleMaximize, isMaximized}) => {
  return (
    <Macwindow windowName={windowName} setWindowState={setWindowState} toggleMaximize={toggleMaximize} isMaximized={isMaximized}>
      <div className="cli-window">
        <Terminal
          commands={commands}
          welcomeMessage={
            "Welcome to rijvaan's Interactive Terminal\nType 'help' to see all available commands\n"
          }
          errorText={
            ` not found`
          }

          
          errorTextStyle={{color:'#a9e225'}}
          promptLabel={'🖥️ user@react-terminal:~$'}
          inputAreaStyle={{display:'flex',
            flexDirection: 'row',
            alignItems: 'center',
            color: 'red'
          }}
          promptLabelStyle={{
    flexShrink: 0,
    whiteSpace: 'nowrap',
    paddingRight: '8px',
    color: '#ff9d00' 
  }}
  inputStyle={{
    flexGrow: 1,
    width: '100%',
    outline: 'none' // Removes the blue border when typing
  }}
        />
      </div>
    </Macwindow>
  )
}

export default Cli
