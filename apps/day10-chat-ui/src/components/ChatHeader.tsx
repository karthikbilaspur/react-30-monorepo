type Props = {
  onClear: () => void
  count: number
}

export function ChatHeader({ onClear, count }: Props) {
  return (
    <div className="header">
      <div>
        <h1>Day 10 - Chat UI</h1>
        <span className="status">
          <span className="dot"></span>
          Online • {count} messages
        </span>
      </div>
      <button className="clear-btn" onClick={onClear} title="Clear chat">
        🗑️
      </button>
    </div>
  )
}