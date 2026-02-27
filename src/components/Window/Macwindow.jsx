import React, { useState } from 'react'
import {Rnd} from 'react-rnd'
import "./macwindow.scss"
const macwindow = ({ children, width="33vw", height="43vh", windowName, setWindowState, toggleMaximize, isMaximized }) => {
  const [position, setPosition] = useState({ x: 300, y: 200 })

  return (
    <Rnd 
      size={isMaximized ? { width: '100vw', height: '95vh' } : { width: width, height: height }} 
      position={isMaximized ? { x: 0, y: 40 } : position}
      onDragStop={(e, d) => {
        if (!isMaximized) {
          setPosition({ x: d.x, y: d.y })
        }
      }}
      disableDragging={isMaximized}
    >
       <div className={`window ${isMaximized ? 'maximized' : ''}`} >
        <div className="nav">
            <div className="dots">
                <div onClick={() => setWindowState(state => ({...state, [windowName]: false}))} className="red dot">
                  <i class="ri-close-line"></i>
                </div>
                <div

                className="yellow dot" onClick={() => toggleMaximize(windowName)}>
                  <i class="ri-subtract-line">
                    </i></div>
                <div className="green dot" onClick={() => toggleMaximize(windowName)}>
                  <i class="ri-expand-diagonal-2-fill"></i>
                </div>

            </div>
            <div className="macusername">
                <h3>rijvankhan~zx7</h3>
            </div>
        </div>
        <div className="mainpage">
          {children}
        </div>
       </div>
    </Rnd>
  )
}

export default macwindow