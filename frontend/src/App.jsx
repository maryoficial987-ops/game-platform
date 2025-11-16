import React, {useState} from 'react'
import CodeEditor from './components/Editor'
import PreviewIframe from './components/PreviewIframe'

export default function App(){
  const [files, setFiles] = useState({
    'index.html': '<!doctype html><html><body><script type="module" src="main.js"></script></body></html>',
    'main.js': 'console.log("Hello from user code")'
  })
  return (
    <div style={{height:'100vh', display:'grid', gridTemplateColumns:'1fr 1fr'}}>
      <div style={{padding:8}}>
        <h2>Editor</h2>
        <CodeEditor value={files['main.js']} onChange={(v)=>setFiles({...files,'main.js':v})} language="javascript" />
      </div>
      <div style={{padding:8}}>
        <h2>Preview</h2>
        <div style={{height:'90%'}}>
          <PreviewIframe files={files} />
        </div>
      </div>
    </div>
  )
}
