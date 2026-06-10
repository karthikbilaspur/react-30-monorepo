import { FieldType } from '../types'
import { FaFont, FaEnvelope, FaHashtag, FaAlignLeft, FaList, FaCheckSquare, FaDotCircle } from 'react-icons/fa'

type Props = {
  onAddField: (type: FieldType) => void
}

const FIELD_TYPES: { type: FieldType; label: string; icon: JSX.Element }[] = [
  { type: 'text', label: 'Text', icon: <FaFont /> },
  { type: 'email', label: 'Email', icon: <FaEnvelope /> },
  { type: 'number', label: 'Number', icon: <FaHashtag /> },
  { type: 'textarea', label: 'Textarea', icon: <FaAlignLeft /> },
  { type: 'select', label: 'Dropdown', icon: <FaList /> },
  { type: 'checkbox', label: 'Checkbox', icon: <FaCheckSquare /> },
  { type: 'radio', label: 'Radio', icon: <FaDotCircle /> },
]

export default function FieldPalette({ onAddField }: Props) {
  return (
    <div className="palette">
      <h3>Add Fields</h3>
      <div className="palette-grid">
        {FIELD_TYPES.map(({ type, label, icon }) => (
          <button key={type} onClick={() => onAddField(type)} className="palette-btn">
            {icon}
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}