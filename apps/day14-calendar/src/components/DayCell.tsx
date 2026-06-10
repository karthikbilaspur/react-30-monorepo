import { format } from 'date-fns'
import { CalendarDay } from '../types'

type Props = {
  day: CalendarDay
  onClickDate: (date: string) => void
  onClickEvent: (id: number) => void
}

export default function DayCell({ day, onClickDate, onClickEvent }: Props) {
  return (
    <div
      className={`day-cell ${!day.isCurrentMonth? 'other-month' : ''} ${day.isToday? 'today' : ''}`}
      onClick={() => onClickDate(format(day.date, 'yyyy-MM-dd'))}
    >
      <div className="day-number">{format(day.date, 'd')}</div>
      <div className="events">
        {day.events.slice(0, 3).map(event => (
          <div
            key={event.id}
            className="event"
            style={{ background: event.color }}
            onClick={e => {
              e.stopPropagation()
              onClickEvent(event.id)
            }}
          >
            {event.title}
          </div>
        ))}
        {day.events.length > 3 && (
          <div className="event-more">+{day.events.length - 3} more</div>
        )}
      </div>
    </div>
  )
}