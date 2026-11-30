import React from 'react'
import Macwindow from './Macwindow'
import "./spotify.scss"

const Spotify = ({windowName, setWindowState, toggleMaximize, isMaximized, ...rest}) => {
  return (
   <Macwindow windowName={windowName} setWindowState={setWindowState} toggleMaximize={toggleMaximize} isMaximized={isMaximized} width='22rem' height='26rem' {...rest}>
     <div className='spotify-window-container'>
       <iframe data-testid="embed-iframe" style={{borderRadius:"12px"}} 
src="https://open.spotify.com/embed/playlist/37i9dQZF1DXbVhgADFy3im?utm_source=generator&theme=0"
       width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
    </div>
   </Macwindow>
  )
}

export default Spotify