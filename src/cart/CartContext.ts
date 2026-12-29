import { createContext, useContext, type Dispatch } from 'react'
import type { CartAction, CartLine, CartTotals } from './cart'

interface CartContextValue {
  lines: CartLine[]
  totals: CartTotals
  itemCount: number
  dispatch: Dispatch<CartAction>
}

export const CartContext = createContext<CartContextValue | null>(null)

export function useCart(): CartContextValue {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart deve ser usado dentro de CartProvider')
  return cart
}
