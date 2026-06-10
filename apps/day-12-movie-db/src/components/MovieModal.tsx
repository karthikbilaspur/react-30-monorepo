import type { Movie } from '../App'

type Props = {
  movie: Movie
  onClose: () => void
}

export function MovieModal({ movie, onClose }: Props) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="close" onClick={onClose}>×</button>
        <div className="modal-content">
          <img src={movie.poster_path} alt={movie.title} />
          <div className="details">
            <h2>{movie.title}</h2>
            <div className="meta">
              <span>{movie.release_date}</span>
              <span className="rating">★ {movie.vote_average.toFixed(1)}</span>
            </div>
            <p className="overview">{movie.overview}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
