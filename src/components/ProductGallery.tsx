import { useState } from 'react'
import type { Product } from '../types/product'
import styles from './ProductGallery.module.css'

export function ProductGallery({ product: { images, category } }: { product: Product }) {
  const [selected, setSelected] = useState(0)
  const current = images[selected] ?? images[0]
  return (
    <div>
      <div className={`tile ${category === 'servicos' ? styles.photo : styles.cutout}`}>
        <img src={current.src} alt={current.alt} width={450} height={300} />
      </div>
      {images.length > 1 && (
        <ul className={styles.thumbs} aria-label="Fotos do produto">
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                aria-label={`Ver foto ${index + 1}`}
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
              >
                <img src={image.src} alt="" width={90} height={60} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
