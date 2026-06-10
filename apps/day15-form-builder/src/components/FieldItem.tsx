import { FormField } from '../types'
import { FaTrash, FaGripVertical } from 'react-icons/fa'

type Props = {
  field: FormField
  isSelected: boolean
  onSelect: () => void
  onDelete: () => void
}

export default function FieldItem({ field, isSelected, onSelect, onDelete }: Props) {
  return (
    <div className={`field-item ${isSelected? 'selected' : ''}`} onClick={onSelect}>
      <FaGripVertical className="drag-handle" />
      <div className="field-info">
        <span className="field-type">{field.type}</span>
        <span className="field-label">{field.label}</span>
      </div>
      <button
        className="delete-btn"
        onClick={e => {
          e.stopPropagation()
          onDelete()
        }}
      >
        <FaTrash />
      </button>
    </div>
  )
}