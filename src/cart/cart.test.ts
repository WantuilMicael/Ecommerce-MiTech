import { describe, expect, it } from 'vitest'
import { cartReducer, getCartLines, getCartTotals, loadCart, saveCart } from './cart'

const xps = 'notebook-xps-13'
const technician = 'tecnico-de-informatica'

describe('cartReducer', () => {
  it('soma a quantidade ao adicionar o mesmo produto', () => {
    const once = cartReducer([], { type: 'add', slug: xps })
    expect(cartReducer(once, { type: 'add', slug: xps })).toEqual([
      { slug: xps, quantity: 2 },
    ])
  })

  it('respeita a quantidade máxima do produto', () => {
    const once = cartReducer([], { type: 'add', slug: technician })
    expect(cartReducer(once, { type: 'add', slug: technician })).toEqual(once)
  })

  it('mantém a quantidade entre 1 e o máximo', () => {
    const items = [{ slug: xps, quantity: 3 }]
    const set = (quantity: number) =>
      cartReducer(items, { type: 'setQuantity', slug: xps, quantity })[0]?.quantity
    expect([set(0), set(NaN), set(99)]).toEqual([1, 1, 10])
  })

  it('não aceita serviço sob orçamento', () => {
    expect(cartReducer([], { type: 'add', slug: 'estrutura-de-redes' })).toEqual([])
  })

  it('ignora produto desconhecido', () => {
    expect(cartReducer([], { type: 'add', slug: 'nao-existe' })).toEqual([])
  })
})

it('separa o total à vista da mensalidade', () => {
  const lines = getCartLines([
    { slug: xps, quantity: 2 },
    { slug: technician, quantity: 1 },
  ])
  expect(getCartTotals(lines)).toEqual({ onceInCents: 2539800, monthlyInCents: 8000 })
})

describe('carrinho salvo', () => {
  it('recupera o que foi salvo', () => {
    saveCart([{ slug: xps, quantity: 2 }])
    expect(loadCart()).toEqual([{ slug: xps, quantity: 2 }])
  })

  it.each(['{invalido', '{}', '[null, 1, {"slug":"nao-existe","quantity":1}]'])(
    'descarta o conteúdo inválido %s',
    (saved) => {
      localStorage.setItem('mitech:carrinho', saved)
      expect(loadCart()).toEqual([])
    },
  )
})
