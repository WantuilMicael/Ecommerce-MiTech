import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import {
  CART_STORAGE_KEY,
  cartReducer,
  getCartLines,
  getCartTotals,
  loadCart,
  saveCart,
} from './cart'
import { useStorageChange } from '../hooks/useStorageChange'
import { CartContext } from './CartContext'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)

  useEffect(() => saveCart(items), [items])
  useStorageChange(CART_STORAGE_KEY, () =>
    dispatch({ type: 'replace', items: loadCart() }),
  )

  const value = useMemo(() => {
    const lines = getCartLines(items)
    return {
      lines,
      totals: getCartTotals(lines),
      itemCount: lines.reduce((total, line) => total + line.quantity, 0),
      dispatch,
    }
  }, [items])

  return <CartContext value={value}>{children}</CartContext>
}
