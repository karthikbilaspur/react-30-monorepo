import useCalendar from './hooks/useCalendar'
import CalendarHeader from './components/CalendarHeader'
import CalendarGrid from './components/CalendarGrid'
import EventModal from './components/EventModal'

export default function App() {
  const {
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
  } = useCalendar()

  return (
    <div className="app">
      <CalendarHeader
        date={currentDate}
        onPrev={prevMonth}
        onNext={nextMonth}
        onToday={goToToday}
      />
      <CalendarGrid
        days={days}
        onSelectDate={setSelectedDate}
        onSelectEvent={id => {
          const event = days.flatMap(d => d.events).find(e => e.id === id)
          if (event) setSelectedEvent(event)
        }}
      />

      {(selectedEvent || selectedDate) && (
        <EventModal
          event={selectedEvent}
          date={selectedDate}
          onClose={() => {
            setSelectedEvent(null)
            setSelectedDate(null)
          }}
          onSave={addEvent}
          onDelete={deleteEvent}
        />
      )}
    </div>
  )
}