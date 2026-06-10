import { FaVolumeUp } from 'react-icons/fa'

type Props = {
  currentTime: number
  duration: number
  volume: number
  onSeek: (time: number) => void
  onVolumeChange: (vol: number) => void
}

const formatTime = (sec: number) => {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function ProgressBar({ currentTime, duration, volume, onSeek, onVolumeChange }: Props) {
  return (
    <>
      <div className="progress">
        <span>{formatTime(currentTime)}</span>
        <input
          type="range"
          min={0}
          max={duration}
          value={currentTime}
          onChange={e => onSeek(Number(e.target.value))}
        />
        <span>{formatTime(duration)}</span>
      </div>

      <div className="volume">
        <FaVolumeUp />
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={e => onVolumeChange(Number(e.target.value))}
        />
      </div>
    </>
  )
}