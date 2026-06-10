import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, isSameMonth, isToday } from 'date-fns'
import { CalendarDay, CalendarEvent } from './types'

export const getMonthDays = (date: Date, events: CalendarEvent[]): CalendarDay[] => {
  const start = startOfWeek(startOfMonth(date))
  const end = endOfWeek(endOfMonth(date))
  const days = eachDayOfInterval({ start, end })

  return days.map(day => ({
    date: day,
    isCurrentMonth: isSameMonth(day, date),
    isToday: isToday(day),
    events: events.filter(e => e.date === format(day, 'yyyy-MM-dd'))
  }))
}

export const EVENT_COLORS = [
  '#1db954', '#e50914', '#1e90ff', '#ffa500', '#9b59b6', '#e91e63'
]