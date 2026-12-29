import { createContext, useContext } from 'react'
import type { FormErrors } from '../hooks/useForm'
import type { Customer, LoginForm, SignupForm } from './account'

interface AuthContextValue {
  customer: Customer | null
  /** Retorna false quando o e-mail ou a senha não conferem. */
  signIn: (form: LoginForm) => Promise<boolean>
  /** Retorna os erros encontrados ou null quando a conta foi criada. */
  signUp: (form: SignupForm) => Promise<FormErrors<SignupForm> | null>
  signOut: () => void
  removeAccount: () => void
  isDialogOpen: boolean
  openDialog: () => void
  closeDialog: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth deve ser usado dentro de AuthProvider')
  return auth
}
