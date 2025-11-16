import React from 'react'
import Editor from '@monaco-editor/react'

export default function CodeEditor({value,onChange,language='javascript'}){
  return (
    <div style={{height:'calc(100vh - 80px)'}}>
      <Editor height="100%" defaultLanguage={language} theme="vs-dark" value={value} onChange={(v)=>onChange(v)} />
    </div>
  )
}
