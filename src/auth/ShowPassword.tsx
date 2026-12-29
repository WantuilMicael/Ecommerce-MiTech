import styles from './AuthDialog.module.css'

interface ShowPasswordProps {
  checked: boolean
  onChange: (checked: boolean) => void
}

export function ShowPassword({ checked, onChange }: ShowPasswordProps) {
  return (
    <label className={styles.showPassword}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      Mostrar senha
    </label>
  )
}
