export type Category = 'notebooks' | 'redes' | 'servicos'

export interface ProductImage {
  src: string
  alt: string
}

interface BaseProduct {
  slug: string
  name: string
  category: Category
  highlights: string[]
  specsTitle: string
  specs: string[]
  images: [ProductImage, ...ProductImage[]]
}

/** Item com preço definido, que pode ir para o carrinho. */
export interface PricedProduct extends BaseProduct {
  billing: 'once' | 'monthly'
  /** Preço em centavos, para evitar erros de arredondamento. */
  priceInCents: number
  paymentNote: string
  maxQuantity: number
}

/** Serviço sem preço fixo, contratado por pedido de orçamento. */
export interface QuoteProduct extends BaseProduct {
  billing: 'quote'
}

export type Product = PricedProduct | QuoteProduct
