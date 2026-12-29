import type { InputHTMLAttributes } from 'react'
import { Field } from './Field'

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  name: string
  label: string
  value: string
  error: string | undefined
  mask?: (value: string) => string
  onChange: (value: string) => void
}

export function TextField({
  name,
  label,
  error,
  mask = (value) => value,
  onChange,
  ...props
}: TextFieldProps) {
  return (
    <Field name={name} label={label} error={error}>
      {(control) => (
        <input
          type="text"
          {...props}
          {...control}
          onChange={(event) => onChange(mask(event.target.value))}
        />
      )}
    </Field>
  )
}
