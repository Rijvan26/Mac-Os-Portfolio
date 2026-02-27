import React from 'react'
import Mackwindow from './Window/macwindow'
import { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { docco} from 'react-syntax-highlighter/dist/esm/styles/hljs';
import "./note.scss"

const Note = ({windowName, setWindowState, toggleMaximize, isMaximized}) => {
    const [markdown, setMarkdown] = useState(null)

    useEffect(() => {
        fetch("/Note.txt")
        .then(res => res.text())
        .then(text => setMarkdown(text))
    },[])
  return (
    <Mackwindow windowName={windowName} setWindowState={setWindowState} toggleMaximize={toggleMaximize} isMaximized={isMaximized}>
        <div className='notewindow'>
            {markdown?   <SyntaxHighlighter language="typescript" style={docco}>
      {markdown}
    </SyntaxHighlighter> : <p>Loading..</p>}

        </div>
    </Mackwindow>
  )
}

export default Note