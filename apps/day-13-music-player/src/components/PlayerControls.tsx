import { FaPlay, FaPause, FaForward, FaBackward } from 'react-icons/fa'

type Props = {
  isPlaying: boolean
  onTogglePlay: () => void
  onNext: () => void
  onPrev: () => void
}

export default function PlayerControls({ isPlaying, onTogglePlay, onNext, onPrev }: Props) {
  return (
    <div className="controls">
      <button onClick={onPrev}><FaBackward /></button>
      <button className="play-btn" onClick={onTogglePlay}>
        {isPlaying? <FaPause /> : <FaPlay />}
      </button>
      <button onClick={onNext}><FaForward /></button>
    </div>
  )
}