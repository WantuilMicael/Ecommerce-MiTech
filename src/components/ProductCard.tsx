import { Link } from 'react-router'
import type { Product } from '../types/product'
import { formatPrice } from '../utils/format'
import styles from './ProductCard.module.css'

export function ProductCard({ product }: { product: Product }) {
  const [cover] = product.images
  return (
    <article className={styles.card}>
      <img src={cover.src} alt={cover.alt} width={450} height={300} loading="lazy" />
      <h3>
        <Link to={`/produtos/${product.slug}`}>{product.name}</Link>
      </h3>
      <ul>
        {product.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      <p className={styles.price}>{formatPrice(product)}</p>
    </article>
  )
}
