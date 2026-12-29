import { Link, useNavigate, useParams } from 'react-router'
import { useCart } from '../cart/CartContext'
import { PageMeta } from '../components/PageMeta'
import { ProductName } from '../components/ProductName'
import { ProductGallery } from '../components/ProductGallery'
import { findProduct } from '../data/products'
import { formatPrice } from '../utils/format'
import { NotFoundPage } from './NotFoundPage'
import styles from './ProductPage.module.css'

export function ProductPage() {
  const { slug } = useParams()
  const { dispatch } = useCart()
  const navigate = useNavigate()
  const product = findProduct(slug)
  if (!product) return <NotFoundPage />

  return (
    <div className="container page">
      <PageMeta
        title={product.name}
        description={`${product.name}: ${product.highlights.join(', ')}.`}
      />
      {product.category === 'servicos' ? (
        <Link viewTransition className="back-link" to="/?categoria=servicos">
          Voltar aos serviços
        </Link>
      ) : (
        <Link viewTransition className="back-link" to="/">
          Voltar aos produtos
        </Link>
      )}
      <div className={styles.layout}>
        <ProductGallery key={product.slug} product={product} />
        <div>
          <h1 className={styles.title}>
            <ProductName name={product.name} />
          </h1>
          {product.billing === 'quote' ? (
            <>
              <p className={styles.quoteNote}>
                O valor depende do tamanho do projeto. Conte o que você precisa para
                receber um orçamento.
              </p>
              <Link className={`button ${styles.add}`} to={`/orcamento/${product.slug}`}>
                {formatPrice(product)}
              </Link>
            </>
          ) : (
            <>
              <p className={styles.price}>
                {formatPrice(product)}
                {product.billing === 'once' && <span> à vista</span>}
              </p>
              <p className={styles.note}>{product.paymentNote}</p>
              <button
                type="button"
                className={`button ${styles.add}`}
                onClick={() => {
                  dispatch({ type: 'add', slug: product.slug })
                  void navigate('/carrinho')
                }}
              >
                Adicionar ao carrinho
              </button>
            </>
          )}
          <h2 className={styles.specsTitle}>{product.specsTitle}</h2>
          <ul className={styles.specs}>
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
