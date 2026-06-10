import type { Movie } from '../App'

type Props = {
  movie: Movie
  onClick: () => void
}

export function MovieCard({ movie, onClick }: Props) {
  const year = movie.release_date?.split('-')[0]

  return (
    <div className="card" onClick={onClick}>
      <div className="poster">
        <img
          src={movie.poster_path || 'https://via.placeholder.com/500x750?text=No+Image'}
          alt={movie.title}
          loading="lazy"
        />
        <div className="rating">{movie.vote_average.toFixed(1)}</div>
      </div>
      <div className="info">
        <h3>{movie.title}</h3>
        <p>{year}</p>
      </div>
    </div>
  )
}
