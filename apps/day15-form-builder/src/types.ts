export type FieldType = 'text' | 'email' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio'

export type FormField = {
  id: string
  type: FieldType
  label: string
  placeholder?: string
  required: boolean
  options?: string[] // for select, radio
  defaultValue?: string | boolean | number
}

export type FormSchema = {
  id: string
  title: string
  description: string
  fields: FormField[]
}