import { CalendarDay } from '../types'
import DayCell from './DayCell'

type Props = {
  days: CalendarDay[]
  onSelectDate: (date: string) => void
  onSelectEvent: (id: number) => void
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function CalendarGrid({ days, onSelectDate, onSelectEvent }: Props) {
  return (
    <div className="calendar">
      <div className="weekdays">
        {WEEKDAYS.map(day => <div key={day}>{day}</div>)}
      </div>
      <div className="grid">
        {days.map((day, i) => (
          <DayCell
            key={i}
            day={day}
            onClickDate={onSelectDate}
            onClickEvent={onSelectEvent}
          />
        ))}
      </div>
    </div>
  )
}