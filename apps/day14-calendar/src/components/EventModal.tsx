import { useState } from 'react'
import { CalendarEvent } from '../types'
import { EVENT_COLORS } from '../utils'

type Props = {
  event?: CalendarEvent | null
  date?: string | null
  onClose: () => void
  onSave: (event: Omit<CalendarEvent, 'id'>) => void
  onDelete?: (id: number) => void
}

export default function EventModal({ event, date, onClose, onSave, onDelete }: Props) {
  const [title, setTitle] = useState(event?.title || '')
  const [time, setTime] = useState(event?.time || '12:00')
  const [color, setColor] = useState(event?.color || EVENT_COLORS[0])
  const [description, setDescription] = useState(event?.description || '')

  const handleSubmit = () => {
    if (!title.trim()) return
    onSave({
      title,
      date: event?.date || date!,
      time,
      color,
      description
    })
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="close" onClick={onClose}>×</button>
        <div className="modal-content">
          <h2>{event? 'Edit Event' : 'New Event'}</h2>
          <div className="form">
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Event title"
              autoFocus
            />
            <input
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
            />
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Description"
              rows={3}
            />
            <div className="colors">
              {EVENT_COLORS.map(c => (
                <button
                  key={c}
                  className={`color-dot ${color === c? 'selected' : ''}`}
                  style={{ background: c }}
                  onClick={() => setColor(c)}
                />
              ))}
            </div>
            <div className="actions">
              {event && onDelete && (
                <button className="delete" onClick={() => onDelete(event.id)}>
                  Delete
                </button>
              )}
              <button className="save" onClick={handleSubmit}>
                {event? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}