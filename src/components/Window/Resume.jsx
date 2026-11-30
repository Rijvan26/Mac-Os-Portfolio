import React from 'react'
import Mackwindow from './Macwindow'
import "./resume.scss"
const Resume = ({windowName, setWindowState, toggleMaximize, isMaximized, ...rest}) => {
  return (
   <Mackwindow windowName={windowName} setWindowState={setWindowState} toggleMaximize={toggleMaximize} isMaximized={isMaximized} {...rest}>
     <div className='resume-pdf'>
       <iframe src="./Rijvan_Khan_Resume.pdf" style={{ border: 'none', width: '100%', height: '100%' }} title="Rijvan Khan Resume PDF"></iframe>
     </div>
   </Mackwindow>
  )
}

export default Resume