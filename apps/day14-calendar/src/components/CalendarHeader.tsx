import { format } from 'date-fns'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

type Props = {
  date: Date
  onPrev: () => void
  onNext: () => void
  onToday: () => void
}

export default function CalendarHeader({ date, onPrev, onNext, onToday }: Props) {
  return (
    <div className="calendar-header">
      <h1>{format(date, 'MMMM yyyy')}</h1>
      <div className="calendar-controls">
        <button onClick={onPrev}><FaChevronLeft /></button>
        <button onClick={onToday}>Today</button>
        <button onClick={onNext}><FaChevronRight /></button>
      </div>
    </div>
  )
}