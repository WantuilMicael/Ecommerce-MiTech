import { findProduct } from '../data/products'
import type { Product } from '../types/product'

export interface CartItem {
  slug: string
  quantity: number
}

export type CartAction =
  | { type: 'add'; slug: string }
  | { type: 'setQuantity'; slug: string; quantity: number }
  | { type: 'remove'; slug: string }
  | { type: 'clear' }

export interface CartLine {
  product: Product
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
      return findProduct(action.slug)
        ? [...items, { slug: action.slug, quantity: 1 }]
        : items
    }
    case 'setQuantity': {
      const max = findProduct(action.slug)?.maxQuantity ?? 1
      const quantity = Math.min(Math.max(1, Math.trunc(action.quantity) || 1), max)
      return items.map((item) =>
        item.slug === action.slug ? { ...item, quantity } : item,
      )
    }
    case 'remove':
      return items.filter((item) => item.slug !== action.slug)
    case 'clear':
      return []
  }
}

export function getCartLines(items: CartItem[]): CartLine[] {
  return items.flatMap(({ slug, quantity }) => {
    const product = findProduct(slug)
    return product
      ? [{ product, quantity, subtotalInCents: product.priceInCents * quantity }]
      : []
  })
}

/** Compras únicas e mensalidades são somadas separadamente. */
export function getCartTotals(lines: CartLine[]): CartTotals {
  const sum = (billing: Product['billing']) =>
    lines
      .filter((line) => line.product.billing === billing)
      .reduce((total, line) => total + line.subtotalInCents, 0)
  return { onceInCents: sum('once'), monthlyInCents: sum('monthly') }
}

const STORAGE_KEY = 'mitech:carrinho'

/** Lê o carrinho salvo e descarta dados inválidos ou produtos que não existem mais. */
export function loadCart(): CartItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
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
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Sem armazenamento disponível, o carrinho dura até a página ser fechada.
  }
}
