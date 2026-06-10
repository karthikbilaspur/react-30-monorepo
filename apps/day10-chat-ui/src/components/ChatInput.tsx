import { useState, KeyboardEvent } from 'react'

type Props = {
  onSend: (text: string) => void
}

export function ChatInput({ onSend }: Props) {
  const [input, setInput] = useState('')

  const handleSend = () => {
    onSend(input)
    setInput('')
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' &&!e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="input-area">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a message... Shift+Enter for new line"
        rows={1}
      />
      <button onClick={handleSend} disabled={!input.trim()}>
        Send
      </button>
    </div>
  )
}