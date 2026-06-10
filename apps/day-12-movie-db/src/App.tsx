import { useState, useEffect } from 'react'
import { SearchBar } from './components/SearchBar'
import { MovieGrid } from './components/MovieGrid'
import { MovieModal } from './components/MovieModal'
import './styles.css'

export type Movie = {
  id: number
  title: string
  poster_path: string
  release_date: string
  vote_average: number
  overview: string
  genre_ids: number[]
}

const MOCK_DATA: Movie[] = [
  {
    id: 1,
    title: 'KGF: Chapter 2',
    poster_path: 'https://image.tmdb.org/t/p/w500/qRyy2UmVv9xfu9bJ9jlVgfKAjYB.jpg',
    release_date: '2022-04-14',
    vote_average: 8.4,
    overview: 'Rocky continues his rise to power in the gold mines of Kolar.',
    genre_ids: [28, 18]
  },
  {
    id: 2,
    title: 'RRR',
    poster_path: 'https://image.tmdb.org/t/p/w500/nEufeZlyAOLqO2brrs0yeF1lgXO.jpg',
    release_date: '2022-03-25',
    vote_average: 7.8,
    overview: 'A tale of two legendary revolutionaries.',
    genre_ids: [28, 12]
  },
  {
    id: 3,
    title: 'Kantara',
    poster_path: 'https://image.tmdb.org/t/p/w500/8Y0GBx5h4m5yiU0VKHx6ZnXxqzF.jpg',
    release_date: '2022-09-30',
    vote_average: 8.2,
    overview: 'A Kambala champion faces forest officer in coastal Karnataka.',
    genre_ids: [28, 27]
  },
  {
    id: 4,
    title: 'Vikram',
    poster_path: 'https://image.tmdb.org/t/p/w500/9H5oTdVa9gqZDAcBVvJRzNcuTMv.jpg',
    release_date: '2022-06-03',
    vote_average: 8.1,
    overview: 'A special agent leads a mission to catch a ghost.',
    genre_ids: [28, 53]
  }
]

export default function App() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Movie[]>(MOCK_DATA)
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<Movie | null>(null)

  const searchMovies = (q: string) => {
    setQuery(q)
    if (!q.trim()) {
      setMovies(MOCK_DATA)
      return
    }
    setLoading(true)
    // Mock search - replace with TMDB API later
    setTimeout(() => {
      const filtered = MOCK_DATA.filter(m =>
        m.title.toLowerCase().includes(q.toLowerCase())
      )
      setMovies(filtered)
      setLoading(false)
    }, 300)
  }

  return (
    <div className="app">
      <h1>Day 12 - Movie DB</h1>
      <SearchBar query={query} onSearch={searchMovies} />

      {loading? (
        <div className="loading">Searching...</div>
      ) : (
        <MovieGrid movies={movies} onSelect={setSelected} />
      )}

      {selected && (
        <MovieModal movie={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}