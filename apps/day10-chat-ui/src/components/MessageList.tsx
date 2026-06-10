import type { Message } from '../App'
import { MessageBubble } from './MessageBubble'
import { TypingIndicator } from './TypingIndicator'

type Props = {
  messages: Message[]
  isTyping: boolean
  bottomRef: React.RefObject<HTMLDivElement>
}

export function MessageList({ messages, isTyping, bottomRef }: Props) {
  return (
    <div className="messages">
      {messages.length === 0 && (
        <div className="empty">
          <p>No messages yet</p>
          <p className="sub">Start the conversation below</p>
        </div>
      )}

      {messages.map(msg => (
        <MessageBubble key={msg.id} message={msg} />
      ))}

      {isTyping && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  )
}