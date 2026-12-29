import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import styles from './Layout.module.css'

export function Layout() {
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
