import { FormSchema } from '../types'

type Props = {
  schema: FormSchema
}

export default function FormPreview({ schema }: Props) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.target as HTMLFormElement)
    console.log('Form data:', Object.fromEntries(formData))
    alert('Check console for form data')
  }

  return (
    <form className="preview" onSubmit={handleSubmit}>
      <h2>{schema.title}</h2>
      {schema.description && <p className="form-desc">{schema.description}</p>}

      {schema.fields.map(field => (
        <div key={field.id} className="preview-field">
          <label>
            {field.label}
            {field.required && <span className="required">*</span>}
          </label>

          {field.type === 'textarea'? (
            <textarea
              name={field.id}
              placeholder={field.placeholder}
              required={field.required}
            />
          ) : field.type === 'select'? (
            <select name={field.id} required={field.required}>
              <option value="">{field.placeholder || 'Select...'}</option>
              {field.options?.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          ) : field.type === 'checkbox'? (
            <input type="checkbox" name={field.id} />
          ) : field.type === 'radio'? (
            <div className="radio-group">
              {field.options?.map(opt => (
                <label key={opt} className="radio-label">
                  <input type="radio" name={field.id} value={opt} required={field.required} />
                  {opt}
                </label>
              ))}
            </div>
          ) : (
            <input
              type={field.type}
              name={field.id}
              placeholder={field.placeholder}
              required={field.required}
            />
          )}
        </div>
      ))}

      <button type="submit" className="submit-btn">Submit</button>
    </form>
  )
}