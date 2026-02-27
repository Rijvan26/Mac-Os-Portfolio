import React from 'react'
import Mackwindow from './Macwindow'
import "./resume.scss"
const Resume = ({windowName, setWindowState, toggleMaximize, isMaximized}) => {
  return (
   <Mackwindow windowName={windowName} setWindowState={setWindowState} toggleMaximize={toggleMaximize} isMaximized={isMaximized}>
     <div className='resume-pdf'>
  <iframe src="./resume.pdf" frameborder="0"></iframe>
    </div>
   </Mackwindow>
  )
}

export default Resume