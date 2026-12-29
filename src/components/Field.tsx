import { useId, type ReactNode } from 'react'
import styles from './Field.module.css'

interface ControlProps {
  id: string
  name: string
  'aria-invalid': boolean
  'aria-describedby': string | undefined
}

interface FieldProps {
  name: string
  label: string
  error: string | undefined
  /** Recebe as propriedades que ligam o campo ao rótulo e ao erro. */
  children: (props: ControlProps) => ReactNode
}

export function Field({ name, label, error, children }: FieldProps) {
  const id = useId()
  const errorId = `${id}-erro`
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {children({
        id,
        name,
        'aria-invalid': Boolean(error),
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  )
}

export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} className={styles.error}>
      {children}
    </p>
  )
}
