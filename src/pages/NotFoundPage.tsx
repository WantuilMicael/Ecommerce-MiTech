import { Link } from 'react-router'
import { PageMeta } from '../components/PageMeta'

export function NotFoundPage() {
  return (
    <div className="container page">
      <PageMeta
        title="Página não encontrada"
        description="Esta página não existe na MiTech."
      />
      <h1>Página não encontrada</h1>
      <p style={{ marginBlock: '1rem 2rem' }}>
        O endereço pode ter mudado ou o produto saiu da loja.
      </p>
      <Link className="button" to="/">
        Ver produtos
      </Link>
    </div>
  )
}
