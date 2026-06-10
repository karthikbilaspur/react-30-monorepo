import { useState, useRef, useEffect } from 'react'
import { Track } from './types'
import SearchBar from './components/SearchBar'
import TrackGrid from './components/TrackGrid'
import PlayerBar from './components/PlayerBar'

const DEMO_TRACKS: Track[] = [
  {
    id: 1,
    title: "Midnight City",
    artist: "M83",
    album: "Hurry Up, We're Dreaming",
    duration: 244,
    cover: "https://i.scdn.co/image/ab67616d0000b273b1c4b76e23414c9f20269b87",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Electric Feel",
    artist: "MGMT",
    album: "Oracular Spectacular",
    duration: 229,
    cover: "https://i.scdn.co/image/ab67616d0000b273c54b8e1d5644b9c74f5b4c8e",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Redbone",
    artist: "Childish Gambino",
    album: "Awaken, My Love!",
    duration: 327,
    cover: "https://i.scdn.co/image/ab67616d0000b273c879e5c1bf20f2b2b3a7d8e4",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
]

export default function App() {
  const [tracks] = useState<Track[]>(DEMO_TRACKS)
  const [currentTrack, setCurrentTrack] = useState<Track | null>(tracks[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [search, setSearch] = useState('')

  const audioRef = useRef<HTMLAudioElement>(null)

  const filtered = tracks.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.artist.toLowerCase().includes(search.toLowerCase())
  )

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) audio.play()
    else audio.pause()
  }, [isPlaying, currentTrack])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  const selectTrack = (track: Track) => {
    setCurrentTrack(track)
    setCurrentTime(0)
    setIsPlaying(true)
  }

  const handleTimeUpdate = () => {
    if (audioRef.current) setCurrentTime(audioRef.current.currentTime)
  }

  const handleSeek = (time: number) => {
    if (audioRef.current) audioRef.current.currentTime = time
    setCurrentTime(time)
  }

  const handleNext = () => {
    if (!currentTrack) return
    const idx = tracks.findIndex(t => t.id === currentTrack.id)
    const next = tracks[(idx + 1) % tracks.length]
    selectTrack(next)
  }

  const handlePrev = () => {
    if (!currentTrack) return
    const idx = tracks.findIndex(t => t.id === currentTrack.id)
    const prev = tracks[(idx - 1 + tracks.length) % tracks.length]
    selectTrack(prev)
  }

  return (
    <div className="app">
      <h1>Day 13 - Music Player</h1>
      <SearchBar value={search} onChange={setSearch} />
      <TrackGrid
        tracks={filtered}
        currentTrack={currentTrack}
        onSelectTrack={selectTrack}
      />

      {currentTrack && (
        <>
          <audio
            ref={audioRef}
            src={currentTrack.src}
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleNext}
          />
          <PlayerBar
            track={currentTrack}
            isPlaying={isPlaying}
            currentTime={currentTime}
            volume={volume}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            onNext={handleNext}
            onPrev={handlePrev}
            onSeek={handleSeek}
            onVolumeChange={setVolume}
          />
        </>
      )}
    </div>
  )
}