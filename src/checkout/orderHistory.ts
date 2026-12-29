import type { Order } from './order'

/*
 * Pedidos feitos com a conta aberta, guardados apenas neste navegador. Cada
 * registro leva o e-mail da conta, para um cliente não ver os pedidos de outro.
 */

interface SavedOrder {
  email: string
  order: Order
}

export const ORDERS_KEY = 'mitech:pedidos'

function isSavedOrder(value: unknown): value is SavedOrder {
  const saved = value as Partial<SavedOrder> | null
  const order = saved?.order as Partial<Order> | null | undefined
  return (
    typeof saved?.email === 'string' &&
    typeof order?.number === 'string' &&
    typeof order.payment === 'string' &&
    typeof order.createdAt === 'string' &&
    !Number.isNaN(Date.parse(order.createdAt)) &&
    Array.isArray(order.items) &&
    order.items.every(
      (item: Partial<Order['items'][number]> | null) =>
        typeof item?.name === 'string' && typeof item.quantity === 'number',
    ) &&
    typeof order.totals?.onceInCents === 'number' &&
    typeof order.totals.monthlyInCents === 'number'
  )
}

function readOrders(): SavedOrder[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(ORDERS_KEY) ?? '[]')
    return Array.isArray(saved) ? saved.filter(isSavedOrder) : []
  } catch {
    return []
  }
}

/** Pedidos da conta, do mais recente para o mais antigo. */
export function loadOrders(email: string): Order[] {
  return readOrders()
    .filter((saved) => saved.email === email)
    .map(({ order }) => order)
    .reverse()
}

export function saveOrder(email: string, order: Order): void {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify([...readOrders(), { email, order }]))
  } catch {
    // Sem espaço disponível, o pedido aparece só na página de confirmação.
  }
}

export function deleteOrders(email: string): void {
  const remaining = readOrders().filter((saved) => saved.email !== email)
  localStorage.setItem(ORDERS_KEY, JSON.stringify(remaining))
}
