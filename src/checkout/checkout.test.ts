import { expect, it } from 'vitest'
import {
  emptyForm,
  isValidCpf,
  maskCep,
  maskCpf,
  maskPhone,
  validateCheckout,
} from './checkout'

it('valida os dígitos verificadores do CPF', () => {
  expect(isValidCpf('529.982.247-25')).toBe(true)
  expect(isValidCpf('529.982.247-24')).toBe(false)
  expect(isValidCpf('111.111.111-11')).toBe(false)
  expect(isValidCpf('123')).toBe(false)
})

it('formata CPF, CEP e telefone, preservando o zero inicial', () => {
  expect(maskCpf('01234567890')).toBe('012.345.678-90')
  expect(maskCep('01001000')).toBe('01001-000')
  expect(maskPhone('2200000000')).toBe('(22) 0000-0000')
  expect(maskPhone('22999998888')).toBe('(22) 99999-8888')
})

it('exige todos os campos, exceto o complemento', () => {
  const expected = Object.keys(emptyForm).filter((field) => field !== 'complemento')
  expect(Object.keys(validateCheckout(emptyForm)).sort()).toEqual(expected.sort())
})
