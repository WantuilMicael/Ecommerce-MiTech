import { digits, isValidCep, isValidCpf, isValidEmail } from '../utils/personalData'
import type { FormErrors } from '../hooks/useForm'

export const emptyLogin = { email: '', senha: '' }

export const emptySignup = {
  nome: '',
  cpf: '',
  email: '',
  senha: '',
  confirmarSenha: '',
  rua: '',
  numero: '',
  bairro: '',
  cidade: '',
  estado: '',
  cep: '',
}

export type LoginForm = typeof emptyLogin
export type SignupForm = typeof emptySignup

/** Dados do cliente, sem nenhuma informação sobre a senha. */
export type Customer = Omit<SignupForm, 'senha' | 'confirmarSenha'>

const MIN_PASSWORD_LENGTH = 8

export function validateLogin(form: LoginForm): FormErrors<LoginForm> {
  const errors: FormErrors<LoginForm> = {}
  if (!isValidEmail(form.email)) errors.email = 'Informe um e-mail como nome@exemplo.com.'
  if (!form.senha) errors.senha = 'Informe sua senha.'
  return errors
}

export function validateSignup(form: SignupForm): FormErrors<SignupForm> {
  const errors: FormErrors<SignupForm> = {}
  if (!form.nome.trim()) errors.nome = 'Informe seu nome.'
  if (!isValidCpf(form.cpf)) errors.cpf = 'Informe um CPF válido, com 11 dígitos.'
  if (!isValidEmail(form.email)) errors.email = 'Informe um e-mail como nome@exemplo.com.'
  if (form.senha.length < MIN_PASSWORD_LENGTH) {
    errors.senha = `Crie uma senha com pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`
  }
  if (!form.confirmarSenha) errors.confirmarSenha = 'Digite a senha novamente.'
  else if (form.confirmarSenha !== form.senha) {
    errors.confirmarSenha = 'As senhas não são iguais.'
  }
  if (!form.rua.trim()) errors.rua = 'Informe a rua.'
  if (!form.numero.trim()) errors.numero = 'Informe o número ou "s/n".'
  if (!form.bairro.trim()) errors.bairro = 'Informe o bairro.'
  if (!form.cidade.trim()) errors.cidade = 'Informe a cidade.'
  if (!form.estado) errors.estado = 'Selecione a UF.'
  if (!isValidCep(form.cep)) errors.cep = 'Informe o CEP com 8 dígitos.'
  return errors
}

/** Mostra só parte do CPF, para não expor o número completo na tela. */
export function hideCpf(cpf: string): string {
  const number = digits(cpf)
  return `***.${number.slice(3, 6)}.${number.slice(6, 9)}-**`
}
