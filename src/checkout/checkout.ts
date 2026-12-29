export const paymentMethods = [
  { id: 'pix', label: 'Pix' },
  { id: 'boleto', label: 'Boleto' },
  { id: 'cartao', label: 'Cartão de crédito' },
] as const

export const states = [
  'AC',
  'AL',
  'AP',
  'AM',
  'BA',
  'CE',
  'DF',
  'ES',
  'GO',
  'MA',
  'MT',
  'MS',
  'MG',
  'PA',
  'PB',
  'PR',
  'PE',
  'PI',
  'RJ',
  'RN',
  'RS',
  'RO',
  'RR',
  'SC',
  'SP',
  'SE',
  'TO',
]

export const emptyForm = {
  nome: '',
  cpf: '',
  email: '',
  telefone: '',
  cep: '',
  rua: '',
  numero: '',
  complemento: '',
  bairro: '',
  cidade: '',
  estado: '',
  pagamento: '',
}

export type CheckoutForm = typeof emptyForm
export type CheckoutField = keyof CheckoutForm
export type CheckoutErrors = Partial<Record<CheckoutField, string>>

const digits = (value: string) => value.replace(/\D/g, '')

export function maskCpf(value: string): string {
  return digits(value)
    .slice(0, 11)
    .replace(/^(\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3}\.\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3}\.\d{3}\.\d{3})(\d)/, '$1-$2')
}

export function maskCep(value: string): string {
  return digits(value)
    .slice(0, 8)
    .replace(/^(\d{5})(\d)/, '$1-$2')
}

export function maskPhone(value: string): string {
  const number = digits(value).slice(0, 11)
  if (number.length <= 2) return number
  const split = number.length > 10 ? 7 : 6
  const rest = number.length > split ? `-${number.slice(split)}` : ''
  return `(${number.slice(0, 2)}) ${number.slice(2, split)}${rest}`
}

export function isValidCpf(value: string): boolean {
  const cpf = digits(value)
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false
  const checkDigit = (length: number) => {
    const sum = [...cpf.slice(0, length)].reduce(
      (total, digit, index) => total + Number(digit) * (length + 1 - index),
      0,
    )
    return ((sum * 10) % 11) % 10
  }
  return checkDigit(9) === Number(cpf[9]) && checkDigit(10) === Number(cpf[10])
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function isValidPhone(value: string): boolean {
  return digits(value).length >= 10
}

const requiredMessages: Partial<Record<CheckoutField, string>> = {
  nome: 'Informe seu nome.',
  rua: 'Informe a rua.',
  numero: 'Informe o número ou "s/n".',
  bairro: 'Informe o bairro.',
  cidade: 'Informe a cidade.',
  estado: 'Selecione o estado.',
  pagamento: 'Escolha a forma de pagamento.',
}

export function validateCheckout(form: CheckoutForm): CheckoutErrors {
  const errors: CheckoutErrors = {}
  for (const [field, message] of Object.entries(requiredMessages)) {
    if (!form[field as CheckoutField].trim()) errors[field as CheckoutField] = message
  }
  if (!isValidCpf(form.cpf)) errors.cpf = 'Informe um CPF válido, com 11 dígitos.'
  if (!isValidEmail(form.email)) {
    errors.email = 'Informe um e-mail como nome@exemplo.com.'
  }
  if (!isValidPhone(form.telefone)) errors.telefone = 'Informe o telefone com DDD.'
  if (digits(form.cep).length !== 8) errors.cep = 'Informe o CEP com 8 dígitos.'
  return errors
}
