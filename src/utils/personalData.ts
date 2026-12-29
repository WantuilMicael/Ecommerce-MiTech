/** Máscaras e validações de dados pessoais usadas por todos os formulários. */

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

export const digits = (value: string) => value.replace(/\D/g, '')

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

export function isValidCep(value: string): boolean {
  return digits(value).length === 8
}
