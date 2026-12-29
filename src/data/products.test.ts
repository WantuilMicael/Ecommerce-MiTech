import { existsSync } from 'node:fs'
import { expect, it } from 'vitest'
import { products } from './products'

it('não repete o endereço de nenhum produto', () => {
  expect(new Set(products.map(({ slug }) => slug)).size).toBe(products.length)
})

it('referencia apenas imagens que existem em public/', () => {
  const missing = products
    .flatMap(({ images }) => images.map(({ src }) => src))
    .filter((src) => !existsSync(`public${src}`))
  expect(missing).toEqual([])
})
