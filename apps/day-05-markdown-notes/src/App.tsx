import { useState, useEffect } from 'react'
import { Editor } from './components/Editor'
import { Preview } from './components/Preview'
import { NoteList } from './components/NoteList'
import './styles.css'

export type Note = {
  id: number
  title: string
  content: string
  updatedAt: number
}

export default function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('day-05-notes')
    return saved? JSON.parse(saved) : [
      { id: 1, title: 'Welcome', content: '# Hello\n\nThis is **markdown**.\n\n- List item 1\n- List item 2', updatedAt: Date.now() }
    ]
  })

  const [activeId, setActiveId] = useState<number>(notes[0]?.id || 0)

  useEffect(() => {
    localStorage.setItem('day-05-notes', JSON.stringify(notes))
  }, [notes])

  const activeNote = notes.find(n => n.id === activeId)

  const updateNote = (content: string) => {
    setNotes(notes.map(n =>
      n.id === activeId? {...n, content, updatedAt: Date.now() } : n
    ))
  }

  const updateTitle = (title: string) => {
    setNotes(notes.map(n =>
      n.id === activeId? {...n, title, updatedAt: Date.now() } : n
    ))
  }

  const addNote = () => {
    const newNote: Note = {
      id: Date.now(),
      title: 'Untitled',
      content: '',
      updatedAt: Date.now()
    }
    setNotes([newNote,...notes])
    setActiveId(newNote.id)
  }

  const deleteNote = (id: number) => {
    const filtered = notes.filter(n => n.id!== id)
    setNotes(filtered)
    if (activeId === id && filtered.length) setActiveId(filtered[0].id)
  }

  return (
    <div className="app">
      <h1>Day 05 - Markdown Notes</h1>

      <div className="layout">
        <NoteList
          notes={notes}
          activeId={activeId}
          onSelect={setActiveId}
          onAdd={addNote}
          onDelete={deleteNote}
        />

        {activeNote? (
          <>
            <Editor
              note={activeNote}
              onUpdateContent={updateNote}
              onUpdateTitle={updateTitle}
            />
            <Preview content={activeNote.content} />
          </>
        ) : (
          <div className="empty-state">
            <p>No note selected</p>
            <button onClick={addNote}>Create first note</button>
          </div>
        )}
      </div>
    </div>
  )
}