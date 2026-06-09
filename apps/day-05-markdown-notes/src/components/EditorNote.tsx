import type { Note } from '../App'

type Props = {
  note: Note
  onUpdateContent: (content: string) => void
  onUpdateTitle: (title: string) => void
}

export function Editor({ note, onUpdateContent, onUpdateTitle }: Props) {
  return (
    <div className="editor">
      <input
        className="title-input"
        value={note.title}
        onChange={(e) => onUpdateTitle(e.target.value)}
        placeholder="Note title"
      />
      <textarea
        value={note.content}
        onChange={(e) => onUpdateContent(e.target.value)}
        placeholder="Start writing markdown..."
        spellCheck={false}
      />
    </div>
  )
}