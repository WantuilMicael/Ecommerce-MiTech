import type { Product } from '../types/product'

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

/** Filtra por categoria e por texto, sem diferenciar acentos nem maiúsculas. */
export function filterProducts(
  products: Product[],
  { query = '', category = '' }: { query?: string; category?: string },
): Product[] {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  return products.filter((product) => {
    if (category && product.category !== category) return false
    const content = normalize(
      [product.name, ...product.highlights, ...product.specs].join(' '),
    )
    return words.every((word) => content.includes(word))
  })
}
