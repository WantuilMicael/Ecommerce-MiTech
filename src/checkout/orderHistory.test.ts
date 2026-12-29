import { expect, it } from 'vitest'
import type { Order } from './order'
import { deleteOrders, loadOrders, saveOrder } from './orderHistory'

const order = (number: string): Order => ({
  number,
  createdAt: '2026-12-29T12:00:00.000Z',
  payment: 'Pix',
  items: [{ name: 'Notebook XPS 13', quantity: 1 }],
  totals: { onceInCents: 1269900, monthlyInCents: 0 },
})
const numbers = (email: string) => loadOrders(email).map(({ number }) => number)

it('separa os pedidos por conta, do mais recente ao mais antigo', () => {
  saveOrder('a@exemplo.com', order('MT-000001'))
  saveOrder('b@exemplo.com', order('MT-000002'))
  saveOrder('a@exemplo.com', order('MT-000003'))
  expect(numbers('a@exemplo.com')).toEqual(['MT-000003', 'MT-000001'])

  deleteOrders('a@exemplo.com')
  expect(numbers('a@exemplo.com')).toEqual([])
  expect(numbers('b@exemplo.com')).toEqual(['MT-000002'])
})

it('ignora registros inválidos', () => {
  localStorage.setItem(
    'mitech:pedidos',
    JSON.stringify([
      null,
      { email: 'a@exemplo.com' },
      { email: 'a@exemplo.com', order: { ...order('MT-000001'), createdAt: 'ontem' } },
      { email: 'a@exemplo.com', order: { ...order('MT-000002'), items: [null] } },
      { email: 'a@exemplo.com', order: order('MT-000003') },
    ]),
  )
  expect(numbers('a@exemplo.com')).toEqual(['MT-000003'])
  localStorage.setItem('mitech:pedidos', '{')
  expect(numbers('a@exemplo.com')).toEqual([])
})
