import { useRef, useState, type FormEvent, type InputHTMLAttributes } from 'react'
import { useNavigate } from 'react-router'
import { useCart } from '../cart/CartContext'
import {
  emptyForm,
  maskCep,
  maskCpf,
  maskPhone,
  paymentMethods,
  states,
  validateCheckout,
  type CheckoutErrors,
  type CheckoutField,
} from '../checkout/checkout'
import { createOrder } from '../checkout/order'
import { EmptyCart } from '../components/EmptyCart'
import { OrderTotals } from '../components/OrderTotals'
import { PageMeta } from '../components/PageMeta'
import styles from './CheckoutPage.module.css'

export function CheckoutPage() {
  const { lines, totals, dispatch } = useCart()
  const navigate = useNavigate()
  const formRef = useRef<HTMLFormElement>(null)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState<CheckoutErrors>({})

  function update(field: CheckoutField, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const found = validateCheckout(form)
    setErrors(found)
    const firstInvalid = Object.keys(emptyForm).find((field) => field in found)
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    const payment = paymentMethods.find(({ id }) => id === form.pagamento)?.label ?? ''
    void navigate('/pedido/confirmado', {
      replace: true,
      state: createOrder(lines, totals, payment),
    })
    dispatch({ type: 'clear' })
  }

  /** Propriedades comuns a todos os campos, incluindo a ligação com o erro. */
  function fieldProps(field: CheckoutField) {
    return {
      id: field,
      name: field,
      value: form[field],
      'aria-invalid': Boolean(errors[field]),
      'aria-describedby': errors[field] ? `${field}-erro` : undefined,
    }
  }

  function renderError(field: CheckoutField) {
    return (
      errors[field] && (
        <p id={`${field}-erro`} className={styles.error}>
          {errors[field]}
        </p>
      )
    )
  }

  function renderInput(
    field: CheckoutField,
    label: string,
    {
      mask = (value) => value,
      ...props
    }: InputHTMLAttributes<HTMLInputElement> & { mask?: (value: string) => string } = {},
  ) {
    return (
      <div className={styles.field}>
        <label htmlFor={field}>{label}</label>
        <input
          type="text"
          {...props}
          {...fieldProps(field)}
          onChange={(event) => update(field, mask(event.target.value))}
        />
        {renderError(field)}
      </div>
    )
  }

  if (lines.length === 0) {
    return (
      <div className="container page">
        <PageMeta title="Pedido" description="Finalize seu pedido na MiTech." />
        <EmptyCart />
      </div>
    )
  }

  return (
    <div className="container page">
      <PageMeta title="Pedido" description="Finalize seu pedido na MiTech." />
      <h1>Fazer pedido</h1>
      <p className={styles.notice}>
        Esta loja é uma demonstração. Seus dados não são enviados nem salvos, e nada é
        cobrado.
      </p>
      <form ref={formRef} className={styles.layout} onSubmit={handleSubmit} noValidate>
        <div>
          <fieldset>
            <legend>Dados pessoais</legend>
            <div className={styles.grid}>
              {renderInput('nome', 'Nome completo', { autoComplete: 'name' })}
              {renderInput('cpf', 'CPF', { inputMode: 'numeric', mask: maskCpf })}
              {renderInput('email', 'E-mail', { type: 'email', autoComplete: 'email' })}
              {renderInput('telefone', 'Telefone', {
                type: 'tel',
                autoComplete: 'tel-national',
                mask: maskPhone,
              })}
            </div>
          </fieldset>
          <fieldset>
            <legend>Endereço</legend>
            <div className={styles.grid}>
              {renderInput('cep', 'CEP', {
                inputMode: 'numeric',
                autoComplete: 'postal-code',
                mask: maskCep,
              })}
              {renderInput('rua', 'Rua', { autoComplete: 'address-line1' })}
              {renderInput('numero', 'Número')}
              {renderInput('complemento', 'Complemento (opcional)', {
                autoComplete: 'address-line2',
              })}
              {renderInput('bairro', 'Bairro', { autoComplete: 'address-level3' })}
              {renderInput('cidade', 'Cidade', { autoComplete: 'address-level2' })}
              <div className={styles.field}>
                <label htmlFor="estado">Estado</label>
                <select
                  {...fieldProps('estado')}
                  autoComplete="address-level1"
                  onChange={(event) => update('estado', event.target.value)}
                >
                  <option value="">Selecione</option>
                  {states.map((state) => (
                    <option key={state}>{state}</option>
                  ))}
                </select>
                {renderError('estado')}
              </div>
            </div>
          </fieldset>
          <fieldset aria-describedby={errors.pagamento ? 'pagamento-erro' : undefined}>
            <legend>Forma de pagamento</legend>
            <div className={styles.payment}>
              {paymentMethods.map(({ id, label }) => (
                <label key={id}>
                  <input
                    type="radio"
                    name="pagamento"
                    value={id}
                    checked={form.pagamento === id}
                    onChange={() => update('pagamento', id)}
                  />
                  {label}
                </label>
              ))}
            </div>
            {renderError('pagamento')}
          </fieldset>
        </div>
        <aside className={styles.summary} aria-label="Resumo do pedido">
          <ul>
            {lines.map(({ product, quantity }) => (
              <li key={product.slug}>
                {quantity} x {product.name}
              </li>
            ))}
          </ul>
          <OrderTotals totals={totals} />
          <button type="submit" className="button">
            Enviar pedido
          </button>
        </aside>
      </form>
    </div>
  )
}
