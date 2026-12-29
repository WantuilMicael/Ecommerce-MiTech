import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { useCart } from '../cart/CartContext'
import { CartIcon } from './CartIcon'
import styles from './Layout.module.css'

export function Layout() {
  const { itemCount } = useCart()
  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#conteudo">
        Ir para o conteúdo
      </a>
      <header className={styles.header}>
        <div className={`container ${styles.bar}`}>
          <Link to="/" className={styles.brand}>
            MiTech
          </Link>
          <nav aria-label="Principal" className={styles.nav}>
            <NavLink to="/" end>
              Produtos
            </NavLink>
            <NavLink to="/sobre">Sobre</NavLink>
            <NavLink
              to="/carrinho"
              className={styles.cart}
              aria-label={`Carrinho (${itemCount})`}
              title="Carrinho"
            >
              <CartIcon />
              {itemCount > 0 && <span className={styles.count}>{itemCount}</span>}
            </NavLink>
          </nav>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <div className={`container ${styles.footerBar}`}>
          <p>© {new Date().getFullYear()} MiTech</p>
          <p>Loja de demonstração. Nenhum pedido é cobrado ou entregue.</p>
        </div>
      </footer>
      {/* Na primeira carga a chave é sempre "default"; o caminho evita herdar a rolagem de outra página. */}
      <ScrollRestoration
        getKey={({ key, pathname }) => (key === 'default' ? pathname : key)}
      />
    </div>
  )
}
