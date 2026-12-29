import { isValidEmail, isValidPhone } from '../utils/personalData'

export const emptyQuote = { nome: '', email: '', telefone: '', mensagem: '' }

export type QuoteForm = typeof emptyQuote
export type QuoteErrors = Partial<Record<keyof QuoteForm, string>>

export function validateQuote(form: QuoteForm): QuoteErrors {
  const errors: QuoteErrors = {}
  if (!form.nome.trim()) errors.nome = 'Informe seu nome.'
  if (!isValidEmail(form.email)) errors.email = 'Informe um e-mail como nome@exemplo.com.'
  if (!isValidPhone(form.telefone)) errors.telefone = 'Informe o telefone com DDD.'
  if (!form.mensagem.trim()) errors.mensagem = 'Descreva o que você precisa.'
  return errors
}
