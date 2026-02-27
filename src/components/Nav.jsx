import React from 'react'
import { useState, useEffect } from 'react'
import "./Nav.scss"
const Nav = () => {
  const [dateTime, setDateTime] = useState('')

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date()
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      
      const dayName = days[now.getDay()]
      const monthName = months[now.getMonth()]
      const date = now.getDate()
      let hours = now.getHours()
      const minutes = now.getMinutes()
      const ampm = hours >= 12 ? 'PM' : 'AM'
      
      hours = hours % 12
      hours = hours ? hours : 12
      const minutesStr = minutes < 10 ? '0' + minutes : minutes
      
      const formattedDateTime = `${dayName} ${monthName} ${date} ${hours}:${minutesStr} ${ampm}`
      setDateTime(formattedDateTime)
    }

    updateDateTime()
    const interval = setInterval(updateDateTime, 60000)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <nav>
        <div className="left">
            <div className="appleicon">
                <img src="/Nav-icons/apple.svg" alt="" />
            </div>
            <div className="navitem">
                <h3>rijvaan</h3>
            </div>
            <div className="navitem">
               <h3>File</h3>
            </div>
            <div className="navitem">
                <h3>Window</h3>
            </div>
            <div className="navitem">
                <h3>Terminal</h3>
            </div>
            <div className="navitem">
                
            </div>
        </div>
        <div className="right">
            <div className="wifi-icon">
                <img src="/Nav-icons/wifi.svg" alt="" />
            </div>
            <div className="date-time">
                {dateTime}
            </div>
        </div>
    </nav>
  )
}

export default Nav