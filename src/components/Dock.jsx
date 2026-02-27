import React from 'react'
import "./dock.scss"

const Dock = ({ windowState, setWindowState }) => {
  return (
  <footer className="dock">
    <div
    onClick={() => {setWindowState(state => ({...state, github:true}))}}
     className="icon github"><img src="/docs-icons/github.svg" alt="" /></div>
    <div
    onClick={() => {setWindowState(state => ({...state, note:true}))}}
     className="icon note"><img src="/docs-icons/note.svg" alt="" /></div>
    <div 
    onClick={() => {setWindowState(state => ({...state, resume:true}))}}
    className="icon pdf"><img src="/docs-icons/pdf.svg" alt="" /></div>
    <div
    onClick={() => {setWindowState(state => ({...state, calender:true}))}}
     className="icon calender"><img src="/docs-icons/calender.svg" alt="" /></div>
    <div
    onClick={() => {setWindowState(state => ({...state, spotify:true}))}}
     className="icon spotify"><img src="/docs-icons/spotify.svg" alt="" /></div>
    <div
      onClick={() =>{
      const Email = "khanrijvan2604@gamil.com"
      const Subject = "The message from portfolio"
     window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${Email}&su=${Subject}`, "_blank");
  
    } }  
      // onClick={() => {setWindowState(state => ({...state, mail:true}))}}
     className="icon mail"><img src="/docs-icons/mail.svg" alt="" /></div>
    <div 
       onClick={() => {window.open("")}}
    // {setWindowState(state => ({...state, link:true}))}
    className="icon link"><img src="/docs-icons/link.svg" alt="" /></div>
    <div
    onClick={() => {setWindowState(state => ({...state, cli:true}))}}
     className="icon cli"><img src="/docs-icons/cli.svg" alt="" /></div>



  </footer>
  )
}

export default Dock