import type { CartTotals } from '../cart/cart'
import { formatCurrency } from '../utils/format'
import styles from './OrderTotals.module.css'

export function OrderTotals({ totals }: { totals: CartTotals }) {
  return (
    <dl className={styles.totals}>
      {totals.onceInCents > 0 && (
        <div>
          <dt>Total à vista</dt>
          <dd>{formatCurrency(totals.onceInCents)}</dd>
        </div>
      )}
      {totals.monthlyInCents > 0 && (
        <div>
          <dt>Mensalidade</dt>
          <dd>{formatCurrency(totals.monthlyInCents)}</dd>
        </div>
      )}
    </dl>
  )
}
