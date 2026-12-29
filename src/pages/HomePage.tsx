import { useRef, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { CategoryCable } from '../components/CategoryCable'
import { PageMeta } from '../components/PageMeta'
import { ProductCard } from '../components/ProductCard'
import { products } from '../data/products'
import { filterProducts } from '../utils/filterProducts'
import styles from './HomePage.module.css'

export function HomePage() {
  const catalogRef = useRef<HTMLDivElement>(null)
  const [params, setParams] = useSearchParams()
  const query = params.get('busca') ?? ''
  const category = params.get('categoria') ?? ''
  const results = filterProducts(products, { query, category })

  const groups = [
    {
      title: 'Produtos',
      className: styles.grid,
      items: results.filter(({ category }) => category !== 'servicos'),
    },
    {
      title: 'Serviços',
      className: styles.services,
      items: results.filter(({ category }) => category === 'servicos'),
    },
  ].filter(({ items }) => items.length > 0)

  function updateFilter(name: 'busca' | 'categoria', value: string) {
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        if (value) next.set(name, value)
        else next.delete(name)
        return next
      },
      { replace: true, preventScrollReset: true },
    )
  }

  // A lista já é filtrada enquanto se digita; enviar só leva até ela.
  function showResults(event: FormEvent) {
    event.preventDefault()
    catalogRef.current?.scrollIntoView()
  }

  return (
    <>
      <PageMeta
        title="Equipamentos e suporte de informática"
        description="Notebooks, roteadores e suporte técnico para empresas em Macaé/RJ."
      />
      <section className={styles.hero}>
        <div className="container">
          <h1>Sua empresa conectada, do cabo ao notebook</h1>
          <div className={styles.heroBottom}>
            <p>
              Equipamentos escolhidos para o trabalho e uma equipe para deixar tudo
              funcionando.
            </p>
            <form role="search" className={styles.search} onSubmit={showResults}>
              <label htmlFor="busca" className="visually-hidden">
                Buscar
              </label>
              <input
                id="busca"
                type="search"
                placeholder="O que você procura?"
                value={query}
                onChange={(event) => updateFilter('busca', event.target.value)}
              />
              <button type="submit">Buscar</button>
            </form>
          </div>
        </div>
      </section>

      <div className={`container ${styles.catalog}`}>
        <CategoryCable
          selected={category}
          onSelect={(id) => updateFilter('categoria', id)}
        />
        <div ref={catalogRef} className={styles.results}>
          <p role="status" className="visually-hidden">
            {results.length === 1
              ? '1 item encontrado'
              : `${results.length} itens encontrados`}
          </p>
          {groups.length > 0 ? (
            groups.map(({ title, className, items }) => (
              <section key={title} className={styles.group} aria-label={title}>
                <h2>{title}</h2>
                <ul className={className}>
                  {items.map((product) => (
                    <li key={product.slug}>
                      <ProductCard product={product} />
                    </li>
                  ))}
                </ul>
              </section>
            ))
          ) : (
            <div className={styles.empty}>
              <p>Nenhum item corresponde a esses filtros.</p>
              <button
                type="button"
                className="button"
                onClick={() => setParams({}, { replace: true, preventScrollReset: true })}
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
