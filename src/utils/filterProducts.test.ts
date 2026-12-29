import { expect, it } from 'vitest'
import { products } from '../data/products'
import { filterProducts } from './filterProducts'

const slugs = (filters: Parameters<typeof filterProducts>[1]) =>
  filterProducts(products, filters).map(({ slug }) => slug)

it('sem filtros, retorna todos os produtos', () => {
  expect(slugs({})).toHaveLength(products.length)
})

it('ignora acentos e maiúsculas na busca', () => {
  expect(slugs({ query: 'TECNICO' })).toEqual(['tecnico-de-informatica'])
})

it('combina categoria e busca', () => {
  expect(slugs({ query: 'latitude', category: 'notebooks' })).toEqual([
    'notebook-latitude-5420',
  ])
  expect(slugs({ query: 'latitude', category: 'redes' })).toEqual([])
})
