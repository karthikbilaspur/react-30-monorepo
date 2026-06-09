import type { Note } from '../App'

type Props = {
  notes: Note[]
  activeId: number
  onSelect: (id: number) => void
  onAdd: () => void
  onDelete: (id: number) => void
}

export function NoteList({ notes, activeId, onSelect, onAdd, onDelete }: Props) {
  return (
    <div className="note-list">
      <button className="add-btn" onClick={onAdd}>+ New Note</button>

      {notes
       .sort((a, b) => b.updatedAt - a.updatedAt)
       .map(note => (
          <div
            key={note.id}
            className={`note-item ${note.id === activeId? 'active' : ''}`}
            onClick={() => onSelect(note.id)}
          >
            <div className="note-title">{note.title || 'Untitled'}</div>
            <div className="note-preview">
              {note.content.slice(0, 40) || 'Empty note'}
            </div>
            <button
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation()
                onDelete(note.id)
              }}
            >
              ×
            </button>
          </div>
        ))}
    </div>
  )
}