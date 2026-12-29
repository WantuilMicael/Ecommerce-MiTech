import type { CartLine, CartTotals } from '../cart/cart'

/** Resumo exibido na confirmação. Não inclui dados pessoais. */
export interface Order {
  number: string
  payment: string
  items: { name: string; quantity: number }[]
  totals: CartTotals
}

export function createOrder(
  lines: CartLine[],
  totals: CartTotals,
  payment: string,
): Order {
  const random = crypto.getRandomValues(new Uint32Array(1))[0] ?? 0
  return {
    number: `MT-${String(random % 1_000_000).padStart(6, '0')}`,
    payment,
    items: lines.map(({ product, quantity }) => ({ name: product.name, quantity })),
    totals,
  }
}
