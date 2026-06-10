import { useFormBuilder } from './hooks/useFormBuilder'
import FieldPalette from './components/FieldPalette'
import FormCanvas from './components/FormCanvas'
import FieldEditor from './components/FieldEditor'
import FormPreview from './components/FormPreview'
import { FaEye, FaEdit, FaDownload } from 'react-icons/fa'

export default function App() {
  const {
    schema,
    selectedField,
    mode,
    setMode,
    addField,
    updateField,
    deleteField,
    updateSchema,
    setSelectedFieldId
  } = useFormBuilder()

  const exportJSON = () => {
    const dataStr = JSON.stringify(schema, null, 2)
    const blob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${schema.title.replace(/\s+/g, '-').toLowerCase()}.json`
    a.click()
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <input
            className="title-input"
            value={schema.title}
            onChange={e => updateSchema({ title: e.target.value })}
          />
          <input
            className="desc-input"
            value={schema.description}
            onChange={e => updateSchema({ description: e.target.value })}
            placeholder="Form description"
          />
        </div>
        <div className="header-actions">
          <button onClick={() => setMode(mode === 'build'? 'preview' : 'build')}>
            {mode === 'build'? <><FaEye /> Preview</> : <><FaEdit /> Edit</>}
          </button>
          <button onClick={exportJSON}><FaDownload /> Export JSON</button>
        </div>
      </header>

      {mode === 'build'? (
        <div className="builder-layout">
          <FieldPalette onAddField={addField} />
          <FormCanvas
            fields={schema.fields}
            selectedFieldId={selectedField?.id || null}
            onSelectField={setSelectedFieldId}
            onDeleteField={deleteField}
          />
          <FieldEditor
            field={selectedField}
            onUpdate={updates => selectedField && updateField(selectedField.id, updates)}
          />
        </div>
      ) : (
        <FormPreview schema={schema} />
      )}
    </div>
  )
}