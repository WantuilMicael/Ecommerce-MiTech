import { Link } from 'react-router'

export function EmptyCart() {
  return (
    <>
      <h1>Seu carrinho está vazio</h1>
      <p style={{ marginBlock: '1rem 2rem' }}>
        Escolha um produto ou serviço para começar.
      </p>
      <Link className="button" to="/">
        Ver produtos
      </Link>
    </>
  )
}
