import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { Field } from '../components/Field'
import { PageMeta } from '../components/PageMeta'
import { TextField } from '../components/TextField'
import { findProduct } from '../data/products'
import { useForm } from '../hooks/useForm'
import { emptyQuote, validateQuote } from '../quote/quote'
import { maskPhone } from '../utils/personalData'
import { NotFoundPage } from './NotFoundPage'
import styles from './QuotePage.module.css'

export function QuotePage() {
  const { slug } = useParams()
  const doneRef = useRef<HTMLHeadingElement>(null)
  const { form, errors, update, bind, submit } = useForm(emptyQuote, validateQuote)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!done) return
    window.scrollTo(0, 0)
    doneRef.current?.focus({ preventScroll: true })
  }, [done])

  const service = findProduct(slug)
  if (service?.billing !== 'quote') return <NotFoundPage />

  if (done) {
    return (
      <div className="container page">
        <PageMeta
          title="Orçamento solicitado"
          description="Pedido de orçamento na MiTech."
        />
        <h1 ref={doneRef} tabIndex={-1} className={styles.done}>
          Orçamento solicitado
        </h1>
        <p className={styles.notice}>
          Serviço: {service.name}. Como esta loja é uma demonstração, seus dados não foram
          enviados e ninguém entrará em contato.
        </p>
        <Link className={`button ${styles.back}`} to="/?categoria=servicos">
          Ver serviços
        </Link>
      </div>
    )
  }

  return (
    <div className="container page">
      <PageMeta
        title={`Orçamento: ${service.name}`}
        description={`Solicite um orçamento de ${service.name.toLowerCase()} à MiTech.`}
      />
      <Link className="back-link" to={`/produtos/${service.slug}`}>
        Voltar ao serviço
      </Link>
      <h1 className={styles.title}>Solicitar orçamento</h1>
      <p className={styles.service}>{service.name}</p>
      <p className={styles.notice}>
        Esta loja é uma demonstração. Seus dados não são enviados nem salvos.
      </p>
      <form
        className={styles.form}
        onSubmit={(event) => {
          if (submit(event)) setDone(true)
        }}
        noValidate
      >
        <TextField label="Nome completo" autoComplete="name" {...bind('nome')} />
        <TextField label="E-mail" type="email" autoComplete="email" {...bind('email')} />
        <TextField
          label="Telefone"
          type="tel"
          autoComplete="tel-national"
          mask={maskPhone}
          {...bind('telefone')}
        />
        <Field name="mensagem" label="O que você precisa?" error={errors.mensagem}>
          {(control) => (
            <textarea
              {...control}
              placeholder="Ex.: quantidade de computadores, tamanho do espaço e prazo"
              value={form.mensagem}
              onChange={(event) => update('mensagem', event.target.value)}
            />
          )}
        </Field>
        <button type="submit" className="button">
          Solicitar orçamento
        </button>
      </form>
    </div>
  )
}
