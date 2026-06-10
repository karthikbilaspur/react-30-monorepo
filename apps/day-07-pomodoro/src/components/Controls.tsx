type Props = {
  isRunning: boolean
  onToggle: () => void
  onReset: () => void
}

export function Controls({ isRunning, onToggle, onReset }: Props) {
  return (
    <div className="controls">
      <button className="main-btn" onClick={onToggle}>
        {isRunning ? 'Pause' : 'Start'}
      </button>
      <button className="reset-btn" onClick={onReset}>
        Reset
      </button>
    </div>
  )
}