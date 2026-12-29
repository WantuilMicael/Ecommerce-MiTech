import { Link, useViewTransitionState } from 'react-router'
import type { Product } from '../types/product'
import { formatPrice } from '../utils/format'
import { ProductName } from './ProductName'
import styles from './ProductCard.module.css'

export function ProductCard({ product }: { product: Product }) {
  const [cover] = product.images
  const path = `/produtos/${product.slug}`
  // Só a foto aberta recebe o nome: ela vai do cartão até a página do produto.
  const isOpening = useViewTransitionState(path)
  const isPhoto = product.category === 'servicos'

  return (
    <article className={styles.card}>
      <div
        className={`tile ${isPhoto ? styles.photo : styles.cutout}`}
        style={{ viewTransitionName: isOpening ? 'foto-produto' : undefined }}
      >
        <img src={cover.src} alt={cover.alt} width={450} height={300} loading="lazy" />
      </div>
      <h3>
        <Link to={path} viewTransition>
          <ProductName name={product.name} />
        </Link>
      </h3>
      <p className={styles.price}>{formatPrice(product)}</p>
      <ul className={styles.highlights}>
        {product.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </article>
  )
}
