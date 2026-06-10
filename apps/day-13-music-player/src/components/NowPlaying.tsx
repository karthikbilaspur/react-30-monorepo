import { Track } from '../types'

type Props = {
  track: Track
}

export default function NowPlaying({ track }: Props) {
  return (
    <div className="now-playing">
      <img src={track.cover} alt={track.title} />
      <div>
        <h4>{track.title}</h4>
        <p>{track.artist}</p>
      </div>
    </div>
  )
}