import { useState, useMemo } from 'react'
import { addMonths, subMonths } from 'date-fns'
import { CalendarEvent } from '../types'
import { getMonthDays } from '../utils'

const INITIAL_EVENTS: CalendarEvent[] = [
  { id: 1, title: "Team Standup", date: "2026-06-09", time: "09:00", color: "#1db954" },
  { id: 2, title: "Design Review", date: "2026-06-12", time: "14:00", color: "#e50914" },
  { id: 3, title: "Ship Day 14", date: "2026-06-15", time: "18:00", color: "#1e90ff" },
]

export default function useCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_EVENTS)
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const days = useMemo(() => getMonthDays(currentDate, events), [currentDate, events])

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1))
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1))
  const goToToday = () => setCurrentDate(new Date())

  const addEvent = (event: Omit<CalendarEvent, 'id'>) => {
    setEvents([...events, {...event, id: Date.now() }])
  }

  const deleteEvent = (id: number) => {
    setEvents(events.filter(e => e.id!== id))
    setSelectedEvent(null)
  }

  return {
    currentDate,
    days,
    selectedEvent,
    selectedDate,
    nextMonth,
    prevMonth,
    goToToday,
    setSelectedEvent,
    setSelectedDate,
    addEvent,
    deleteEvent
  }
}