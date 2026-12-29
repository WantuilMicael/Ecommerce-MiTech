import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router'
import { maskPhone } from '../checkout/checkout'
import { Field } from '../components/Field'
import { PageMeta } from '../components/PageMeta'
import { findProduct } from '../data/products'
import {
  emptyQuote,
  validateQuote,
  type QuoteErrors,
  type QuoteField,
} from '../quote/quote'
import { NotFoundPage } from './NotFoundPage'
import styles from './QuotePage.module.css'

export function QuotePage() {
  const { slug } = useParams()
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const [form, setForm] = useState(emptyQuote)
  const [errors, setErrors] = useState<QuoteErrors>({})
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!done) return
    window.scrollTo(0, 0)
    doneRef.current?.focus({ preventScroll: true })
  }, [done])

  const service = findProduct(slug)
  if (service?.billing !== 'quote') return <NotFoundPage />

  function update(field: QuoteField, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const found = validateQuote(form)
    setErrors(found)
    const firstInvalid = Object.keys(emptyQuote).find((field) => field in found)
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    setDone(true)
  }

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
      <Link to={`/produtos/${service.slug}`}>Voltar ao serviço</Link>
      <h1 className={styles.title}>Solicitar orçamento</h1>
      <p className={styles.service}>{service.name}</p>
      <p className={styles.notice}>
        Esta loja é uma demonstração. Seus dados não são enviados nem salvos.
      </p>
      <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate>
        <Field name="nome" label="Nome completo" error={errors.nome}>
          {(control) => (
            <input
              {...control}
              autoComplete="name"
              value={form.nome}
              onChange={(event) => update('nome', event.target.value)}
            />
          )}
        </Field>
        <Field name="email" label="E-mail" error={errors.email}>
          {(control) => (
            <input
              {...control}
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => update('email', event.target.value)}
            />
          )}
        </Field>
        <Field name="telefone" label="Telefone" error={errors.telefone}>
          {(control) => (
            <input
              {...control}
              type="tel"
              autoComplete="tel-national"
              value={form.telefone}
              onChange={(event) => update('telefone', maskPhone(event.target.value))}
            />
          )}
        </Field>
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
