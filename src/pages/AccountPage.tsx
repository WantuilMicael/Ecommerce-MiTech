import { hideCpf } from '../auth/account'
import { useAuth } from '../auth/AuthContext'
import { PageMeta } from '../components/PageMeta'
import styles from './AccountPage.module.css'

export function AccountPage() {
  const { customer, openDialog, signOut, removeAccount } = useAuth()

  function handleRemove() {
    if (
      window.confirm('Excluir sua conta deste navegador? Não será possível recuperá-la.')
    ) {
      removeAccount()
    }
  }

  return (
    <div className="container page">
      <PageMeta title="Minha conta" description="Área do cliente da MiTech." />
      <h1>Minha conta</h1>
      {customer ? (
        <>
          <dl className={styles.data}>
            <dt>Nome</dt>
            <dd>{customer.nome}</dd>
            <dt>CPF</dt>
            <dd>{hideCpf(customer.cpf)}</dd>
            <dt>E-mail</dt>
            <dd>{customer.email}</dd>
            <dt>Endereço</dt>
            <dd>
              {customer.rua}, {customer.numero}, {customer.bairro}
              <br />
              {customer.cidade}/{customer.estado}, {customer.cep}
            </dd>
          </dl>
          <div className={styles.actions}>
            <button type="button" className="button" onClick={signOut}>
              Sair
            </button>
            <button type="button" className={styles.remove} onClick={handleRemove}>
              Excluir conta
            </button>
          </div>
        </>
      ) : (
        <>
          <p className={styles.signedOut}>Entre para ver seus dados ou crie uma conta.</p>
          <button type="button" className="button" onClick={openDialog}>
            Entrar ou criar conta
          </button>
        </>
      )}
    </div>
  )
}
