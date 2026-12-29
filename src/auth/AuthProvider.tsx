import { useMemo, useState, type ReactNode } from 'react'
import {
  closeSession,
  createAccount,
  deleteAccount,
  loadSession,
  openSession,
  SESSION_KEY,
} from './accountStorage'
import { useStorageChange } from '../hooks/useStorageChange'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomer] = useState(loadSession)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  useStorageChange(SESSION_KEY, () => setCustomer(loadSession()))

  const value = useMemo(
    () => ({
      customer,
      isDialogOpen,
      openDialog: () => setIsDialogOpen(true),
      closeDialog: () => setIsDialogOpen(false),
      signIn: async (form: Parameters<typeof openSession>[0]) => {
        const found = await openSession(form)
        if (found) setCustomer(found)
        return found !== null
      },
      signUp: async (form: Parameters<typeof createAccount>[0]) => {
        const result = await createAccount(form)
        if ('errors' in result) return result.errors
        setCustomer(result.customer)
        return null
      },
      signOut: () => {
        closeSession()
        setCustomer(null)
      },
      removeAccount: () => {
        if (customer) deleteAccount(customer.email)
        setCustomer(null)
      },
    }),
    [customer, isDialogOpen],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
