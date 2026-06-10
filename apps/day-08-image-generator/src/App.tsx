import { useState, useRef } from 'react'
import { Uploader } from './components/Uploader'
import { Controls } from './components/Controls'
import { Preview } from './components/Preview'
import './styles.css'

export type ImageData = {
  file: File
  url: string
  size: number
}

export default function App() {
  const [original, setOriginal] = useState<ImageData | null>(null)
  const [compressed, setCompressed] = useState<ImageData | null>(null)
  const [quality, setQuality] = useState(0.7)
  const [loading, setLoading] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleUpload = (file: File) => {
    const url = URL.createObjectURL(file)
    setOriginal({ file, url, size: file.size })
    setCompressed(null)
  }

  const compressImage = () => {
    if (!original ||!canvasRef.current) return

    setLoading(true)
    const img = new Image()
    img.src = original.url

    img.onload = () => {
      const canvas = canvasRef.current!
      const ctx = canvas.getContext('2d')!

      canvas.width = img.width
      canvas.height = img.height
      ctx.drawImage(img, 0, 0)

      canvas.toBlob(
        (blob) => {
          if (!blob) return
          const url = URL.createObjectURL(blob)
          setCompressed({
            file: new File([blob], `compressed-${original.file.name}`, { type: 'image/jpeg' }),
            url,
            size: blob.size
          })
          setLoading(false)
        },
        'image/jpeg',
        quality
      )
    }
  }

  const download = () => {
    if (!compressed) return
    const a = document.createElement('a')
    a.href = compressed.url
    a.download = compressed.file.name
    a.click()
  }

  const savings = original && compressed
   ? Math.round((1 - compressed.size / original.size) * 100)
    : 0

  return (
    <div className="app">
      <h1>Day 08 - Image Compressor</h1>
      <p className="subtitle">Reduce image size without losing quality</p>

      {!original? (
        <Uploader onUpload={handleUpload} />
      ) : (
        <>
          <Controls
            quality={quality}
            onQualityChange={setQuality}
            onCompress={compressImage}
            onReset={() => {
              setOriginal(null)
              setCompressed(null)
            }}
            loading={loading}
          />

          <Preview
            original={original}
            compressed={compressed}
            savings={savings}
            onDownload={download}
          />
        </>
      )}

      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  )
}