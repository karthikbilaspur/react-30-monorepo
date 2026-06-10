import type { Movie } from '../App'
import { MovieCard } from './MovieCard'

type Props = {
  movies: Movie[]
  onSelect: (movie: Movie) => void
}

export function MovieGrid({ movies, onSelect }: Props) {
  if (!movies.length) {
    return <div className="empty">No movies found. Try "KGF" or "RRR"</div>
  }

  return (
    <div className="grid">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} onClick={() => onSelect(movie)} />
      ))}
    </div>
  )
}