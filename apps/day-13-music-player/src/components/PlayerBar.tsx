import { Track } from '../types'
import NowPlaying from './NowPlaying'
import PlayerControls from './PlayerControls'
import ProgressBar from './ProgressBar'

type Props = {
  track: Track
  isPlaying: boolean
  currentTime: number
  volume: number
  onTogglePlay: () => void
  onNext: () => void
  onPrev: () => void
  onSeek: (time: number) => void
  onVolumeChange: (vol: number) => void
}

export default function PlayerBar({
  track,
  isPlaying,
  currentTime,
  volume,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onVolumeChange
}: Props) {
  return (
    <div className="player-bar">
      <NowPlaying track={track} />
      <PlayerControls
        isPlaying={isPlaying}
        onTogglePlay={onTogglePlay}
        onNext={onNext}
        onPrev={onPrev}
      />
      <ProgressBar
        currentTime={currentTime}
        duration={track.duration}
        volume={volume}
        onSeek={onSeek}
        onVolumeChange={onVolumeChange}
      />
    </div>
  )
}