import { Link } from 'react-router'
import { useCart } from '../cart/CartContext'
import { EmptyCart } from '../components/EmptyCart'
import { OrderTotals } from '../components/OrderTotals'
import { PageMeta } from '../components/PageMeta'
import { formatCurrency } from '../utils/format'
import styles from './CartPage.module.css'

export function CartPage() {
  const { lines, totals, dispatch } = useCart()

  return (
    <div className="container page">
      <PageMeta
        title="Carrinho"
        description="Revise os itens do seu carrinho na MiTech."
      />
      {lines.length === 0 ? (
        <EmptyCart />
      ) : (
        <>
          <h1>Carrinho</h1>
          <div className={styles.layout}>
            <ul className={styles.items}>
              {lines.map(({ product, quantity, subtotalInCents }) => (
                <li key={product.slug}>
                  <img src={product.images[0].src} alt="" width={120} height={80} />
                  <div>
                    <h2>
                      <Link to={`/produtos/${product.slug}`}>{product.name}</Link>
                    </h2>
                    <div className={styles.controls}>
                      {product.maxQuantity > 1 && (
                        <label>
                          Quantidade
                          <select
                            value={quantity}
                            aria-label={`Quantidade de ${product.name}`}
                            onChange={(event) =>
                              dispatch({
                                type: 'setQuantity',
                                slug: product.slug,
                                quantity: Number(event.target.value),
                              })
                            }
                          >
                            {Array.from({ length: product.maxQuantity }, (_, index) => (
                              <option key={index} value={index + 1}>
                                {index + 1}
                              </option>
                            ))}
                          </select>
                        </label>
                      )}
                      <button
                        type="button"
                        aria-label={`Remover ${product.name}`}
                        onClick={() => dispatch({ type: 'remove', slug: product.slug })}
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                  <p className={styles.subtotal}>
                    {formatCurrency(subtotalInCents)}
                    {product.billing === 'monthly' && ' por mês'}
                  </p>
                </li>
              ))}
            </ul>
            <aside className={styles.summary} aria-label="Resumo">
              <OrderTotals totals={totals} />
              <Link className="button" to="/pedido">
                Fazer pedido
              </Link>
            </aside>
          </div>
        </>
      )}
    </div>
  )
}
