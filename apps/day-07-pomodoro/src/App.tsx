import { useState, useEffect, useRef } from 'react'
import { Timer } from './components/Timer'
import { Controls } from './components/Controls'
import { Settings } from './components/Settings'
import './styles.css'

export type Mode = 'work' | 'break' | 'longBreak'

export default function App() {
  const [workMinutes, setWorkMinutes] = useState(25)
  const [breakMinutes, setBreakMinutes] = useState(5)
  const [longBreakMinutes, setLongBreakMinutes] = useState(15)
  
  const [mode, setMode] = useState<Mode>('work')
  const [secondsLeft, setSecondsLeft] = useState(workMinutes * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [completedSessions, setCompletedSessions] = useState(0)
  
  const intervalRef = useRef<number>()

  const getDuration = (m: Mode) => {
    if (m === 'work') return workMinutes * 60
    if (m === 'break') return breakMinutes * 60
    return longBreakMinutes * 60
  }

  useEffect(() => {
    if (isRunning && secondsLeft > 0) {
      intervalRef.current = window.setInterval(() => {
        setSecondsLeft(s => s - 1)
      }, 1000)
    } else if (secondsLeft === 0) {
      handleComplete()
    }
    return () => clearInterval(intervalRef.current)
  }, [isRunning, secondsLeft])

  const handleComplete = () => {
    setIsRunning(false)
    new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=').play().catch(() => {})
    
    if (mode === 'work') {
      const newCount = completedSessions + 1
      setCompletedSessions(newCount)
      const nextMode = newCount % 4 === 0 ? 'longBreak' : 'break'
      setMode(nextMode)
      setSecondsLeft(getDuration(nextMode))
    } else {
      setMode('work')
      setSecondsLeft(getDuration('work'))
    }
  }

  const reset = () => {
    setIsRunning(false)
    setSecondsLeft(getDuration(mode))
  }

  const toggle = () => setIsRunning(!isRunning)

  const switchMode = (newMode: Mode) => {
    setIsRunning(false)
    setMode(newMode)
    setSecondsLeft(getDuration(newMode))
  }

  return (
    <div className={`app ${mode}`}>
      <h1>Day 07 - Pomodoro Timer</h1>
      
      <div className="tabs">
        <button 
          className={mode === 'work' ? 'active' : ''} 
          onClick={() => switchMode('work')}
        >
          Work
        </button>
        <button 
          className={mode === 'break' ? 'active' : ''} 
          onClick={() => switchMode('break')}
        >
          Break
        </button>
        <button 
          className={mode === 'longBreak' ? 'active' : ''} 
          onClick={() => switchMode('longBreak')}
        >
          Long Break
        </button>
      </div>

      <Timer seconds={secondsLeft} />
      
      <Controls 
        isRunning={isRunning} 
        onToggle={toggle} 
        onReset={reset} 
      />

      <div className="sessions">
        Sessions completed: {completedSessions}
      </div>

      <Settings
        work={workMinutes}
        breakTime={breakMinutes}
        longBreak={longBreakMinutes}
        onWorkChange={setWorkMinutes}
        onBreakChange={setBreakMinutes}
        onLongBreakChange={setLongBreakMinutes}
      />
    </div>
  )
}