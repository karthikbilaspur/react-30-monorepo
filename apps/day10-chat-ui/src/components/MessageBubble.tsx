import type { Message } from '../App'

type Props = {
  message: Message
}

export function MessageBubble({ message }: Props) {
  const time = new Date(message.timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  })

  return (
    <div className={`msg-row ${message.sender}`}>
      <div className="bubble">
        <p>{message.text}</p>
        <span className="time">{time}</span>
      </div>
    </div>
  )
}