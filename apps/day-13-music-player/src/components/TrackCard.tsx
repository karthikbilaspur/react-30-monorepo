import { Track } from '../types'

type Props = {
  track: Track
  isActive: boolean
  onSelect: (track: Track) => void
}

const formatTime = (sec: number) => {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function TrackCard({ track, isActive, onSelect }: Props) {
  return (
    <div
      className={`card ${isActive? 'active' : ''}`}
      onClick={() => onSelect(track)}
    >
      <div className="poster">
        <img src={track.cover} alt={track.title} />
        <span className="rating">{formatTime(track.duration)}</span>
      </div>
      <div className="info">
        <h3>{track.title}</h3>
        <p>{track.artist}</p>
      </div>
    </div>
  )
}