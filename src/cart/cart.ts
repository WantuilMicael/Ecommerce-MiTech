import { findPricedProduct } from '../data/products'
import type { PricedProduct } from '../types/product'

export interface CartItem {
  slug: string
  quantity: number
}

export type CartAction =
  | { type: 'add'; slug: string }
  | { type: 'setQuantity'; slug: string; quantity: number }
  | { type: 'remove'; slug: string }
  | { type: 'clear' }
  | { type: 'replace'; items: CartItem[] }

export interface CartLine {
  product: PricedProduct
  quantity: number
  subtotalInCents: number
}

export interface CartTotals {
  onceInCents: number
  monthlyInCents: number
}

export function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add': {
      const current = items.find((item) => item.slug === action.slug)
      if (current) {
        return cartReducer(items, {
          type: 'setQuantity',
          slug: action.slug,
          quantity: current.quantity + 1,
        })
      }
      return findPricedProduct(action.slug)
        ? [...items, { slug: action.slug, quantity: 1 }]
        : items
    }
    case 'setQuantity': {
      const max = findPricedProduct(action.slug)?.maxQuantity ?? 1
      const quantity = Math.min(Math.max(1, Math.trunc(action.quantity) || 1), max)
      return items.map((item) =>
        item.slug === action.slug ? { ...item, quantity } : item,
      )
    }
    case 'remove':
      return items.filter((item) => item.slug !== action.slug)
    case 'clear':
      return []
    case 'replace':
      return action.items
  }
}

export function getCartLines(items: CartItem[]): CartLine[] {
  return items.flatMap(({ slug, quantity }) => {
    const product = findPricedProduct(slug)
    return product
      ? [{ product, quantity, subtotalInCents: product.priceInCents * quantity }]
      : []
  })
}

/** Compras únicas e mensalidades são somadas separadamente. */
export function getCartTotals(lines: CartLine[]): CartTotals {
  const sum = (billing: PricedProduct['billing']) =>
    lines
      .filter((line) => line.product.billing === billing)
      .reduce((total, line) => total + line.subtotalInCents, 0)
  return { onceInCents: sum('once'), monthlyInCents: sum('monthly') }
}

export const CART_STORAGE_KEY = 'mitech:carrinho'

/** Lê o carrinho salvo e descarta dados inválidos ou produtos que não existem mais. */
export function loadCart(): CartItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? '[]')
    if (!Array.isArray(saved)) return []
    return saved.reduce<CartItem[]>((items, entry: Partial<CartItem> | null) => {
      if (typeof entry?.slug !== 'string' || typeof entry.quantity !== 'number')
        return items
      if (items.some((item) => item.slug === entry.slug)) return items
      const added = cartReducer(items, { type: 'add', slug: entry.slug })
      return cartReducer(added, {
        type: 'setQuantity',
        slug: entry.slug,
        quantity: entry.quantity,
      })
    }, [])
  } catch {
    return []
  }
}

export function saveCart(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Sem armazenamento disponível, o carrinho dura até a página ser fechada.
  }
}
