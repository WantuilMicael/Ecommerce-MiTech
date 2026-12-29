import { useState } from 'react'
import { Link } from 'react-router'
import { loadOrders, ORDERS_KEY } from '../checkout/orderHistory'
import { useStorageChange } from '../hooks/useStorageChange'
import { formatDate } from '../utils/format'
import { OrderSummary } from './OrderSummary'
import styles from './OrderHistory.module.css'

export function OrderHistory({ email }: { email: string }) {
  const [orders, setOrders] = useState(() => loadOrders(email))
  useStorageChange(ORDERS_KEY, () => setOrders(loadOrders(email)))

  if (orders.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Você ainda não fez pedidos com esta conta.</p>
        <Link className="button" to="/">
          Ver produtos
        </Link>
      </div>
    )
  }

  return (
    <ul className={styles.orders}>
      {orders.map((order) => (
        <li key={order.number + order.createdAt}>
          <div>
            <h3>Pedido {order.number}</h3>
            <time dateTime={order.createdAt}>{formatDate(order.createdAt)}</time>
          </div>
          <div>
            <OrderSummary order={order} />
          </div>
        </li>
      ))}
    </ul>
  )
}
