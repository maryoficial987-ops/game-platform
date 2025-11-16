import React, { useRef, useEffect } from 'react'

export default function PreviewIframe({ files }){
  const ref = useRef(null)
  useEffect(()=>{
    const iframe = ref.current
    if(!iframe) return
    const doc = iframe.contentDocument || iframe.contentWindow.document
    const html = files['index.html'] || '<!doctype html><html><body></body></html>'
    doc.open(); doc.write(html); doc.close();
    if(files['main.js']){
      const blob = new Blob([files['main.js']], {type:'text/javascript'});
      const url = URL.createObjectURL(blob);
      const script = doc.createElement('script');
      script.type='module'; script.src = url;
      doc.body.appendChild(script);
    }
  }, [files])
  return <iframe ref={ref} sandbox="allow-scripts allow-same-origin" style={{width:'100%', height:'100%'}} />
}
