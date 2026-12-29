import { useState, type FormEvent } from 'react'

export type FormErrors<T> = Partial<Record<keyof T, string>>

/** Guarda valores e erros de um formulário e leva o foco ao primeiro campo inválido. */
export function useForm<T extends Record<string, string>>(
  initial: T,
  validate: (form: T) => FormErrors<T>,
) {
  type FieldName = keyof T & string
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState<FormErrors<T>>({})

  function update(field: FieldName, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  /** Preenche só os campos vazios, para não apagar o que já foi digitado. */
  function fillEmpty(values: Partial<T>) {
    setForm((current) => {
      const missing = Object.entries(values).filter(([field]) => current[field] === '')
      return { ...current, ...Object.fromEntries(missing) }
    })
  }

  /** Propriedades que ligam um campo de texto ao formulário. */
  function bind(field: FieldName) {
    return {
      name: field,
      value: form[field] ?? '',
      error: errors[field],
      onChange: (value: string) => update(field, value),
    }
  }

  function showErrors(formElement: HTMLFormElement, found: FormErrors<T>): boolean {
    setErrors(found)
    const firstInvalid = Object.keys(initial).find((field) => found[field])
    if (!firstInvalid) return false
    formElement.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
    return true
  }

  /** Impede o envio nativo e retorna se o formulário está válido. */
  function submit(event: FormEvent<HTMLFormElement>): boolean {
    event.preventDefault()
    return !showErrors(event.currentTarget, validate(form))
  }

  return { form, errors, update, bind, fillEmpty, submit, showErrors }
}
