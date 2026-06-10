import { useState } from 'react'
import { FilterBar } from './components/FilterBar'
import { ImageGrid } from './components/ImageGrid'
import { Lightbox } from './components/Lightbox'
import './styles.css'

export type Image = {
  id: number
  url: string
  title: string
  category: 'nature' | 'city' | 'animals'
}

const mockImages: Image[] = [
  { id: 1, url: 'https://picsum.photos/id/10/400/300', title: 'Forest Path', category: 'nature' },
  { id: 2, url: 'https://picsum.photos/id/11/400/300', title: 'Mountain Lake', category: 'nature' },
  { id: 3, url: 'https://picsum.photos/id/20/400/300', title: 'City Street', category: 'city' },
  { id: 4, url: 'https://picsum.photos/id/21/400/300', title: 'Skyline', category: 'city' },
  { id: 5, url: 'https://picsum.photos/id/40/400/300', title: 'Cat Closeup', category: 'animals' },
  { id: 6, url: 'https://picsum.photos/id/237/400/300', title: 'Dog Portrait', category: 'animals' },
  { id: 7, url: 'https://picsum.photos/id/15/400/300', title: 'Waterfall', category: 'nature' },
  { id: 8, url: 'https://picsum.photos/id/26/400/300', title: 'Night City', category: 'city' },
  { id: 9, url: 'https://picsum.photos/id/1025/400/300', title: 'Puppy', category: 'animals' },
]

export default function App() {
  const [filter, setFilter] = useState<'all' | Image['category']>('all')
  const [lightboxId, setLightboxId] = useState<number | null>(null)

  const filtered = filter === 'all'
   ? mockImages
    : mockImages.filter(img => img.category === filter)

  const lightboxImage = mockImages.find(img => img.id === lightboxId)

  return (
    <div className="app">
      <h1>Day 09 - Image Gallery</h1>

      <FilterBar activeFilter={filter} onFilterChange={setFilter} />

      <ImageGrid images={filtered} onImageClick={setLightboxId} />

      {lightboxImage && (
        <Lightbox
          image={lightboxImage}
          onClose={() => setLightboxId(null)}
        />
      )}
    </div>
  )
}