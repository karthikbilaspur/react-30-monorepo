import { FormField } from '../types'
import FieldItem from './FieldItem'

type Props = {
  fields: FormField[]
  selectedFieldId: string | null
  onSelectField: (id: string) => void
  onDeleteField: (id: string) => void
}

export default function FormCanvas({ fields, selectedFieldId, onSelectField, onDeleteField }: Props) {
  if (fields.length === 0) {
    return <div className="empty">Add fields from the left to start building</div>
  }

  return (
    <div className="canvas">
      {fields.map(field => (
        <FieldItem
          key={field.id}
          field={field}
          isSelected={selectedFieldId === field.id}
          onSelect={() => onSelectField(field.id)}
          onDelete={() => onDeleteField(field.id)}
        />
      ))}
    </div>
  )
}