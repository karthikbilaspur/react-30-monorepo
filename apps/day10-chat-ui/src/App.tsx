import { useState, useEffect, useRef } from 'react'
import { ChatHeader } from './components/ChatHeader'
import { MessageList } from './components/MessageList'
import { ChatInput } from './components/ChatInput'
import './styles.css'

export type Message = {
  id: number
  text: string
  sender: 'user' | 'bot'
  timestamp: number
}

const BOT_RESPONSES = [
  "That's interesting! Tell me more.",
  "I see what you mean.",
  "Got it 👍",
  "Can you explain that differently?",
  "Makes sense. What's next?",
  "I'm thinking... yes, that works.",
  "Nice! How did you figure that out?"
]

export default function App() {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('day-10-chat')
    return saved? JSON.parse(saved) : [
      { id: 1, text: 'Hey! This is a mock chat UI', sender: 'bot', timestamp: Date.now() - 60000 }
    ]
  })
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    localStorage.setItem('day-10-chat', JSON.stringify(messages))
  }, [messages])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = (text: string) => {
    if (!text.trim()) return

    const userMsg: Message = {
      id: Date.now(),
      text: text.trim(),
      sender: 'user',
      timestamp: Date.now()
    }

    setMessages(prev => [...prev, userMsg])
    setIsTyping(true)

    // Mock bot reply
    setTimeout(() => {
      const botMsg: Message = {
        id: Date.now() + 1,
        text: BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)],
        sender: 'bot',
        timestamp: Date.now()
      }
      setMessages(prev => [...prev, botMsg])
      setIsTyping(false)
    }, 800 + Math.random() * 1200)
  }

  const clearChat = () => {
    setMessages([])
    localStorage.removeItem('day-10-chat')
  }

  return (
    <div className="app">
      <ChatHeader onClear={clearChat} count={messages.length} />
      <MessageList
        messages={messages}
        isTyping={isTyping}
        bottomRef={messagesEndRef}
      />
      <ChatInput onSend={sendMessage} />
    </div>
  )
}