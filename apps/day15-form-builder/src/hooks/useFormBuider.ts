import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { FormField, FormSchema, FieldType } from '../types'

export function useFormBuilder() {
  const [schema, setSchema] = useState<FormSchema>({
    id: uuidv4(),
    title: 'Untitled Form',
    description: '',
    fields: []
  })
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null)
  const [mode, setMode] = useState<'build' | 'preview'>('build')

  const addField = (type: FieldType) => {
    const newField: FormField = {
      id: uuidv4(),
      type,
      label: `New ${type} field`,
      required: false,
     ...(type === 'select' || type === 'radio'? { options: ['Option 1', 'Option 2'] } : {})
    }
    setSchema(s => ({...s, fields: [...s.fields, newField] }))
    setSelectedFieldId(newField.id)
  }

  const updateField = (id: string, updates: Partial<FormField>) => {
    setSchema(s => ({
     ...s,
      fields: s.fields.map(f => (f.id === id? {...f,...updates } : f))
    }))
  }

  const deleteField = (id: string) => {
    setSchema(s => ({...s, fields: s.fields.filter(f => f.id!== id) }))
    if (selectedFieldId === id) setSelectedFieldId(null)
  }

  const moveField = (fromIdx: number, toIdx: number) => {
    setSchema(s => {
      const fields = [...s.fields]
      const [moved] = fields.splice(fromIdx, 1)
      fields.splice(toIdx, 0, moved)
      return {...s, fields }
    })
  }

  const updateSchema = (updates: Partial<Omit<FormSchema, 'fields'>>) => {
    setSchema(s => ({...s,...updates }))
  }

  const selectedField = schema.fields.find(f => f.id === selectedFieldId) || null

  return {
    schema,
    selectedField,
    mode,
    setMode,
    addField,
    updateField,
    deleteField,
    moveField,
    updateSchema,
    setSelectedFieldId
  }
}