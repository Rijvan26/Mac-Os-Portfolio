import React, { useState } from 'react';
import Mackwindow from './Macwindow';
import './Calendar.scss';

const MacOSCalendar = ({windowName, setWindowState, toggleMaximize, isMaximized, ...rest}) => {
  const [currDate, setCurrDate] = useState(new Date());

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(currDate.getFullYear(), currDate.getMonth(), 1).getDay();
  
  const monthName = currDate.toLocaleString('default', { month: 'long' });
  const year = currDate.getFullYear();

  const days = Array.from({ length: daysInMonth(year, currDate.getMonth()) }, (_, i) => i + 1);
  const prevPadding = Array(firstDayIndex).fill(null);

  const changeMonth = (offset) => {
    setCurrDate(prevdate => {
      return new Date(prevdate.getFullYear(), prevdate.getMonth() + offset, 1)
    })
  }
  return (
    <Mackwindow windowName={windowName} height='400px' setWindowState={setWindowState} toggleMaximize={toggleMaximize} isMaximized={isMaximized} {...rest}>
     

<div className="window-container">
       <div className='calender-header'>
          <div className='Monthname'>{monthName} {year}</div>
      <div className='changebtns'>
        <button
        onClick={() => changeMonth(-1)}
        ><i class="ri-arrow-left-s-line"></i></button>
        <button onClick={() => setCurrDate(new Date())}>Today</button>
      <button
        onClick={() => changeMonth(1)}
        ><i class="ri-arrow-right-s-line"></i></button>
      </div>
      </div>
      
      <div className="calendar-grid">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <div key={d} className="weekday">{d}</div>)}
        {prevPadding.map((_, i) => <div key={`p-${i}`} className="day empty"></div>)}
        {days.map(d => (
          <div key={d} className={`day ${d === new Date().getDate() ? 'today' : ''}`}>
            {d}
          </div>
        ))}
      </div>
    </div>
    </Mackwindow>
    
  );
};

export default MacOSCalendar;