import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { cartReducer, getCartLines, getCartTotals, loadCart, saveCart } from './cart'
import { CartContext } from './CartContext'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)

  useEffect(() => saveCart(items), [items])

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
