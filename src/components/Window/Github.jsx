import React from 'react'
import Macwindow from './Macwindow'
import githubData from '../../assets/github.json'
import "./github.scss"  

const GitCard = ({ data = {id:1,image:"",title:"",description:"",repolink:"",livelink:"",tech:[],features:[],category:"",status:""}}) => {
        return <div className="card">
            <img src={data.image} alt="" />
            <h1>{data.title}</h1>
            <p>{data.description}</p>
             <div className="tags">
              {
                data.tech.map(tech => <span key={tech} className="tag">{tech}</span>)
              }
                </div> 
                <div className="urls">
          <a href={data.repolink}>Repository</a>
          <a href={data.livelink}>Live Demo</a>
                </div>
        </div>
}

const Github = ({ windowName, setWindowState, toggleMaximize, isMaximized }) => {


  return (
    <Macwindow windowName={windowName} setWindowState={setWindowState} toggleMaximize={toggleMaximize} isMaximized={isMaximized}>
        <div className="cards">
        {githubData.map(project => {
            return <GitCard data={project} />
        })}
        </div>
    </Macwindow>
  )
}

export default Github