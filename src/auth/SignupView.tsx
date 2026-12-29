import { useState, type FormEvent } from 'react'
import { Field, FieldError } from '../components/Field'
import { TextField } from '../components/TextField'
import { useForm } from '../hooks/useForm'
import { maskCep, maskCpf, states } from '../utils/personalData'
import { emptySignup, validateSignup } from './account'
import { useAuth } from './AuthContext'
import styles from './AuthDialog.module.css'
import { ShowPassword } from './ShowPassword'

export function SignupView({ onSuccess }: { onSuccess: () => void }) {
  const { signUp } = useAuth()
  const { form, errors, update, bind, submit, showErrors } = useForm(
    emptySignup,
    validateSignup,
  )
  const [showPassword, setShowPassword] = useState(false)
  const [failure, setFailure] = useState('')
  const [pending, setPending] = useState(false)
  const passwordType = showPassword ? 'text' : 'password'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const formElement = event.currentTarget
    if (!submit(event) || pending) return
    setFailure('')
    setPending(true)
    try {
      const found = await signUp(form)
      if (found) showErrors(formElement, found)
      else onSuccess()
    } catch {
      setFailure('Não foi possível criar a conta. Abra o site por localhost ou https.')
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
      <p>
        Esta loja é uma demonstração: a conta fica salva só neste navegador. Não use uma
        senha que você já usa em outro site.
      </p>
      <TextField label="Nome" autoComplete="name" {...bind('nome')} />
      <div className={styles.row}>
        <TextField label="CPF" inputMode="numeric" mask={maskCpf} {...bind('cpf')} />
        <TextField label="E-mail" type="email" autoComplete="email" {...bind('email')} />
      </div>
      <div className={styles.row}>
        <TextField
          label="Senha"
          type={passwordType}
          autoComplete="new-password"
          {...bind('senha')}
        />
        <TextField
          label="Confirmar senha"
          type={passwordType}
          autoComplete="new-password"
          {...bind('confirmarSenha')}
        />
      </div>
      <ShowPassword checked={showPassword} onChange={setShowPassword} />
      <fieldset>
        <legend>Endereço</legend>
        <div className={styles.street}>
          <TextField label="Rua" autoComplete="address-line1" {...bind('rua')} />
          <TextField label="Nº" {...bind('numero')} />
        </div>
        <div className={styles.row}>
          <TextField label="Bairro" autoComplete="address-level3" {...bind('bairro')} />
          <TextField label="Cidade" autoComplete="address-level2" {...bind('cidade')} />
        </div>
        <div className={styles.row}>
          <Field name="estado" label="UF" error={errors.estado}>
            {(control) => (
              <select
                {...control}
                autoComplete="address-level1"
                value={form.estado}
                onChange={(event) => update('estado', event.target.value)}
              >
                <option value="">Selecione</option>
                {states.map((state) => (
                  <option key={state}>{state}</option>
                ))}
              </select>
            )}
          </Field>
          <TextField
            label="CEP"
            inputMode="numeric"
            autoComplete="postal-code"
            mask={maskCep}
            {...bind('cep')}
          />
        </div>
      </fieldset>
      <div role="alert">{failure && <FieldError>{failure}</FieldError>}</div>
      <button type="submit" className="button">
        {pending ? 'Criando conta…' : 'Criar conta'}
      </button>
    </form>
  )
}
