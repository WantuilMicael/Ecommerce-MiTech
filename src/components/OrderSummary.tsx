import type { Order } from '../checkout/order'
import { OrderTotals } from './OrderTotals'
import styles from './OrderSummary.module.css'

export function OrderSummary({ order }: { order: Order }) {
  return (
    <>
      <ul className={styles.items}>
        {order.items.map(({ name, quantity }) => (
          <li key={name}>
            {quantity} x {name}
          </li>
        ))}
      </ul>
      <p>Pagamento: {order.payment}</p>
      <OrderTotals totals={order.totals} />
    </>
  )
}
