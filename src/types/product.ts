export type Category = 'notebooks' | 'redes' | 'servicos'

export interface ProductImage {
  src: string
  alt: string
}

export interface Product {
  slug: string
  name: string
  category: Category
  /** Preço em centavos, para evitar erros de arredondamento. */
  priceInCents: number
  billing: 'once' | 'monthly'
  paymentNote: string
  highlights: string[]
  specsTitle: string
  specs: string[]
  images: [ProductImage, ...ProductImage[]]
  maxQuantity: number
}
