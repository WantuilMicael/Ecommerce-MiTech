import { useState, type FormEvent } from 'react'
import { FieldError } from '../components/Field'
import { TextField } from '../components/TextField'
import { useForm } from '../hooks/useForm'
import { emptyLogin, validateLogin } from './account'
import { useAuth } from './AuthContext'
import styles from './AuthDialog.module.css'
import { ShowPassword } from './ShowPassword'

export function LoginView({ onSuccess }: { onSuccess: () => void }) {
  const { signIn } = useAuth()
  const { form, bind, submit } = useForm(emptyLogin, validateLogin)
  const [showPassword, setShowPassword] = useState(false)
  const [failure, setFailure] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!submit(event) || pending) return
    setFailure('')
    setPending(true)
    try {
      if (await signIn(form)) onSuccess()
      else setFailure('E-mail ou senha incorretos.')
    } catch {
      setFailure('Não foi possível entrar. Abra o site por localhost ou https.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={(event) => void handleSubmit(event)}
      noValidate
    >
      <TextField label="E-mail" type="email" autoComplete="email" {...bind('email')} />
      <TextField
        label="Senha"
        type={showPassword ? 'text' : 'password'}
        autoComplete="current-password"
        {...bind('senha')}
      />
      <ShowPassword checked={showPassword} onChange={setShowPassword} />
      <div role="alert">{failure && <FieldError>{failure}</FieldError>}</div>
      <button type="submit" className="button">
        {pending ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  )
}
