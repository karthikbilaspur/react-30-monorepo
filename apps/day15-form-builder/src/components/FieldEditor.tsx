import { FormField } from '../types'

type Props = {
  field: FormField | null
  onUpdate: (updates: Partial<FormField>) => void
}

export default function FieldEditor({ field, onUpdate }: Props) {
  if (!field) {
    return (
      <div className="editor">
        <div className="empty">Select a field to edit</div>
      </div>
    )
  }

  const handleOptionsChange = (val: string) => {
    const options = val.split('\n').filter(Boolean)
    onUpdate({ options })
  }

  return (
    <div className="editor">
      <h3>Field Settings</h3>
      <label>
        Label
        <input
          value={field.label}
          onChange={e => onUpdate({ label: e.target.value })}
        />
      </label>

      {field.type!== 'checkbox' && (
        <label>
          Placeholder
          <input
            value={field.placeholder || ''}
            onChange={e => onUpdate({ placeholder: e.target.value })}
          />
        </label>
      )}

      {(field.type === 'select' || field.type === 'radio') && (
        <label>
          Options — one per line
          <textarea
            value={field.options?.join('\n') || ''}
            onChange={e => handleOptionsChange(e.target.value)}
            rows={4}
          />
        </label>
      )}

      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={field.required}
          onChange={e => onUpdate({ required: e.target.checked })}
        />
        Required field
      </label>
    </div>
  )
}