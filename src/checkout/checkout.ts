import { isValidCep, isValidCpf, isValidEmail, isValidPhone } from '../utils/personalData'

export const paymentMethods = [
  { id: 'pix', label: 'Pix' },
  { id: 'boleto', label: 'Boleto' },
  { id: 'cartao', label: 'Cartão de crédito' },
] as const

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
  if (!isValidCep(form.cep)) errors.cep = 'Informe o CEP com 8 dígitos.'
  return errors
}
