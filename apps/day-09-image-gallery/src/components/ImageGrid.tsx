import type { Image } from '../App'

type Props = {
  images: Image[]
  onImageClick: (id: number) => void
}

export function ImageGrid({ images, onImageClick }: Props) {
  return (
    <div className="image-grid">
      {images.map(img => (
        <div
          key={img.id}
          className="image-card"
          onClick={() => onImageClick(img.id)}
        >
          <img src={img.url} alt={img.title} loading="lazy" />
          <div className="overlay">
            <span>{img.title}</span>
          </div>
        </div>
      ))}
    </div>
  )
}