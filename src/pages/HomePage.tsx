import { useSearchParams } from 'react-router'
import { NetworkCable } from '../components/NetworkCable'
import { PageMeta } from '../components/PageMeta'
import { ProductCard } from '../components/ProductCard'
import { categories, products } from '../data/products'
import { filterProducts } from '../utils/filterProducts'
import styles from './HomePage.module.css'

export function HomePage() {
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

  return (
    <>
      <PageMeta
        title="Equipamentos e suporte de informática"
        description="Notebooks, roteadores e suporte técnico para empresas em Macaé/RJ."
      />
      <section className={styles.hero}>
        <div className={`container ${styles.heroText}`}>
          <h1>Sua empresa conectada, do cabo ao notebook</h1>
          <p>
            Equipamentos escolhidos para o trabalho e uma equipe para deixar tudo
            funcionando.
          </p>
        </div>
        <NetworkCable />
      </section>

      <div className={`container ${styles.catalog}`}>
        <div className={styles.filters}>
          <div className={styles.search}>
            <label htmlFor="busca" className="visually-hidden">
              Buscar
            </label>
            <input
              id="busca"
              type="search"
              placeholder="Buscar produto ou serviço"
              value={query}
              onChange={(event) => updateFilter('busca', event.target.value)}
            />
          </div>
          <div role="group" aria-label="Categorias" className={styles.categories}>
            {[{ id: '', label: 'Todos' }, ...categories].map(({ id, label }) => (
              <button
                key={label}
                type="button"
                aria-pressed={category === id}
                onClick={() => updateFilter('categoria', id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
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
    </>
  )
}
