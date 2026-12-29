import { Link, Navigate, useLocation } from 'react-router'
import type { Order } from '../checkout/order'
import { OrderTotals } from '../components/OrderTotals'
import { PageMeta } from '../components/PageMeta'
import styles from './ConfirmationPage.module.css'

export function ConfirmationPage() {
  const order = useLocation().state as Order | null
  if (!order) return <Navigate to="/" replace />

  return (
    <div className="container page">
      <PageMeta title="Pedido enviado" description="Resumo do seu pedido na MiTech." />
      <h1>Pedido enviado</h1>
      <p className={styles.lead}>
        O número é <strong>{order.number}</strong>. Como esta loja é uma demonstração,
        nada será cobrado ou entregue.
      </p>
      <div className={styles.summary}>
        <ul>
          {order.items.map(({ name, quantity }) => (
            <li key={name}>
              {quantity} x {name}
            </li>
          ))}
        </ul>
        <p>Pagamento: {order.payment}</p>
        <OrderTotals totals={order.totals} />
      </div>
      <Link className="button" to="/">
        Ver produtos
      </Link>
    </div>
  )
}
