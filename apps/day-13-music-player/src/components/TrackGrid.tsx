import { Track } from '../types'
import TrackCard from './TrackCard'

type Props = {
  tracks: Track[]
  currentTrack: Track | null
  onSelectTrack: (track: Track) => void
}

export default function TrackGrid({ tracks, currentTrack, onSelectTrack }: Props) {
  if (tracks.length === 0) {
    return <div className="empty">No tracks found</div>
  }

  return (
    <div className="grid">
      {tracks.map(track => (
        <TrackCard
          key={track.id}
          track={track}
          isActive={currentTrack?.id === track.id}
          onSelect={onSelectTrack}
        />
      ))}
    </div>
  )
}