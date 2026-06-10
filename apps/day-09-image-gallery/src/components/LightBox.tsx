import type { Image } from '../App'
import { useEffect } from 'react'

type Props = {
  image: Image
  onClose: () => void
}

export function Lightbox({ image, onClose }: Props) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className="lightbox" onClick={onClose}>
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <img src={image.url.replace('/400/300', '/800/600')} alt={image.title} />
        <div className="lightbox-title">{image.title}</div>
      </div>
    </div>
  )
}