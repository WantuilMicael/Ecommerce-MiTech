import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { PageMeta } from '../components/PageMeta'
import { contact, mission, values } from '../data/company'
import styles from './AboutPage.module.css'

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="Sobre"
        description="Conheça a história, a missão e os valores da MiTech, de Macaé/RJ."
      />
      <div className={`container page ${styles.intro}`}>
        <div className={styles.story}>
          <h1>Sobre a MiTech</h1>
          <p className={styles.lead}>
            Vendemos o equipamento, montamos a rede e continuamos por perto quando algo
            para de funcionar.
          </p>
          <p>
            A MiTech nasceu em Macaé, no Rio de Janeiro, para resolver um problema comum:
            a empresa compra o computador em um lugar, contrata a rede em outro e, quando
            algo falha, não sabe para quem ligar.
          </p>
          <p>
            Por isso reunimos tudo em uma só equipe. Escolhemos notebooks e roteadores
            pensados para o trabalho, passamos os cabos, configuramos servidores e
            estações e cuidamos da manutenção.
          </p>
          <p>
            Atendemos de escritórios que estão montando a primeira rede a empresas que
            precisam organizar a que já têm.
          </p>
        </div>
        <img
          src="/imagens/produtos/tecnico-1.jpg"
          alt="Técnico montando os componentes de um computador"
          width={900}
          height={600}
        />
      </div>

      <section className={styles.mission} aria-labelledby="missao">
        <div className="container">
          <h2 id="missao">Nossa missão</h2>
          <p>{mission}</p>
        </div>
      </section>

      <section className="container page" aria-labelledby="valores">
        <h2 id="valores">Nossos valores</h2>
        <p className={styles.valuesIntro}>
          Um cabo de rede só funciona bem com os quatro pares de fios ligados. Com os
          nossos valores é igual.
        </p>
        <ul className={styles.values}>
          {values.map(({ name, description, color }) => (
            <li key={name} style={{ '--wire': color } as CSSProperties}>
              <h3>{name}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`container ${styles.contact}`} aria-labelledby="contato">
        <div>
          <h2 id="contato">Contato</h2>
          <p>Os dados desta seção são fictícios, porque a loja é uma demonstração.</p>
          <Link className="button" to="/?categoria=servicos">
            Ver serviços
          </Link>
        </div>
        <dl>
          {contact.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
