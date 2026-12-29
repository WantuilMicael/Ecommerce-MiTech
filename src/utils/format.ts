import type { Product } from '../types/product'

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function formatCurrency(cents: number): string {
  return currency.format(cents / 100)
}

export function formatPrice(product: Product): string {
  if (product.billing === 'quote') return 'Solicitar orçamento'
  const price = formatCurrency(product.priceInCents)
  return product.billing === 'monthly' ? `${price} por mês` : price
}

const date = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' })

export function formatDate(iso: string): string {
  return date.format(new Date(iso))
}
