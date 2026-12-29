import { PageMeta } from '../components/PageMeta'
import styles from './AboutPage.module.css'

export function AboutPage() {
  return (
    <div className={`container page ${styles.about}`}>
      <PageMeta
        title="Sobre"
        description="Conheça a MiTech e fale com a nossa equipe em Macaé/RJ."
      />
      <h1>Sobre a MiTech</h1>
      <p className={styles.lead}>
        Criamos a MiTech para oferecer soluções completas e de qualidade em tecnologia
        empresarial em todo o país.
      </p>
      <h2>Contato</h2>
      <dl className={styles.contact}>
        <dt>Endereço</dt>
        <dd>Rua Carlos de Andrade, 1536, Centro, Macaé/RJ, 27900-555</dd>
        <dt>Telefone</dt>
        <dd>
          <a href="tel:+552235442111">+55 22 3544-2111</a>
        </dd>
        <dt>E-mail</dt>
        <dd>
          <a href="mailto:contato@mitech.com.br">contato@mitech.com.br</a>
        </dd>
      </dl>
    </div>
  )
}
