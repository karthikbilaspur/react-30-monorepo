type Props = {
  seconds: number
}

export function Timer({ seconds }: Props) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  
  return (
    <div className="timer">
      {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
    </div>
  )
}