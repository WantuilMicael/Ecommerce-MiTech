import type { CartLine, CartTotals } from '../cart/cart'

/** Resumo exibido na confirmação e no histórico. Não inclui dados pessoais. */
export interface Order {
  number: string
  /** Data e hora em ISO 8601. */
  createdAt: string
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
    createdAt: new Date().toISOString(),
    payment,
    items: lines.map(({ product, quantity }) => ({ name: product.name, quantity })),
    totals,
  }
}
