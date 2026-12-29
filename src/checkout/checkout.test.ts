import { expect, it } from 'vitest'
import { emptyForm, validateCheckout } from './checkout'

it('exige todos os campos, exceto o complemento', () => {
  const expected = Object.keys(emptyForm).filter((field) => field !== 'complemento')
  expect(Object.keys(validateCheckout(emptyForm)).sort()).toEqual(expected.sort())
})
