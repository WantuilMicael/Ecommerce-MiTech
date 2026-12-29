import { deleteOrders } from '../checkout/orderHistory'
import type { FormErrors } from '../hooks/useForm'
import type { Customer, LoginForm, SignupForm } from './account'

/*
 * Contas simuladas, guardadas apenas neste navegador. Isto não substitui a
 * autenticação de um servidor: veja docs/decisoes/0002-conta-simulada.md.
 */

interface StoredAccount {
  customer: Customer
  salt: string
  passwordHash: string
}

const ACCOUNTS_KEY = 'mitech:contas'
export const SESSION_KEY = 'mitech:sessao'
const HASH_ITERATIONS = 600_000

const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')

async function hashPassword(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt: encoder.encode(salt),
      iterations: HASH_ITERATIONS,
    },
    key,
    256,
  )
  return toHex(new Uint8Array(bits))
}

const normalizeEmail = (email: string) => email.trim().toLowerCase()

function isStoredAccount(value: unknown): value is StoredAccount {
  const account = value as Partial<StoredAccount> | null
  return (
    typeof account?.passwordHash === 'string' &&
    typeof account.salt === 'string' &&
    typeof account.customer?.email === 'string' &&
    typeof account.customer.nome === 'string' &&
    typeof account.customer.cpf === 'string'
  )
}

function readAccounts(): StoredAccount[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? '[]')
    return Array.isArray(saved) ? saved.filter(isStoredAccount) : []
  } catch {
    return []
  }
}

function findAccount(email: string): StoredAccount | undefined {
  return readAccounts().find(({ customer }) => customer.email === normalizeEmail(email))
}

export function loadSession(): Customer | null {
  try {
    const email = localStorage.getItem(SESSION_KEY)
    return email ? (findAccount(email)?.customer ?? null) : null
  } catch {
    return null
  }
}

export function closeSession(): void {
  localStorage.removeItem(SESSION_KEY)
}

export type SignupResult = { customer: Customer } | { errors: FormErrors<SignupForm> }

export async function createAccount(form: SignupForm): Promise<SignupResult> {
  const customer: Customer = {
    nome: form.nome.trim(),
    cpf: form.cpf,
    email: normalizeEmail(form.email),
    rua: form.rua.trim(),
    numero: form.numero.trim(),
    bairro: form.bairro.trim(),
    cidade: form.cidade.trim(),
    estado: form.estado,
    cep: form.cep,
  }
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)))
  const passwordHash = await hashPassword(form.senha, salt)

  const accounts = readAccounts()
  if (accounts.some((account) => account.customer.email === customer.email)) {
    return { errors: { email: 'Já existe uma conta com este e-mail.' } }
  }
  if (accounts.some((account) => account.customer.cpf === customer.cpf)) {
    return { errors: { cpf: 'Já existe uma conta com este CPF.' } }
  }
  localStorage.setItem(
    ACCOUNTS_KEY,
    JSON.stringify([...accounts, { customer, salt, passwordHash }]),
  )
  localStorage.setItem(SESSION_KEY, customer.email)
  return { customer }
}

/** Retorna null quando o e-mail ou a senha não conferem, sem dizer qual dos dois. */
export async function openSession({ email, senha }: LoginForm): Promise<Customer | null> {
  const account = findAccount(email)
  if (!account) return null
  if ((await hashPassword(senha, account.salt)) !== account.passwordHash) return null
  localStorage.setItem(SESSION_KEY, account.customer.email)
  return account.customer
}

export function deleteAccount(email: string): void {
  const remaining = readAccounts().filter(({ customer }) => customer.email !== email)
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(remaining))
  deleteOrders(email)
  closeSession()
}
