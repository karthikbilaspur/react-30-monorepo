import { useState } from 'react'
import { QrInput } from './components/QrInput'
import { QrDisplay } from './components/QrDisplay'
import './styles.css'

export default function App() {
  const [text, setText] = useState('https://meta.ai')
  const [size, setSize] = useState(200)

  return (
    <div className="app">
      <h1>Day 06 - QR Code Generator</h1>
      <p className="subtitle">Type anything and get a QR code instantly</p>
      
      <QrInput 
        text={text} 
        size={size}
        onTextChange={setText}
        onSizeChange={setSize}
      />
      
      <QrDisplay text={text} size={size} />
    </div>
  )
}