import { useState, type ComponentProps, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { useCart } from '../cart/CartContext'
import {
  emptyForm,
  paymentMethods,
  validateCheckout,
  type CheckoutField,
} from '../checkout/checkout'
import { createOrder } from '../checkout/order'
import { saveOrder } from '../checkout/orderHistory'
import { EmptyCart } from '../components/EmptyCart'
import { Field, FieldError } from '../components/Field'
import { OrderTotals } from '../components/OrderTotals'
import { PageMeta } from '../components/PageMeta'
import { TextField } from '../components/TextField'
import { useForm } from '../hooks/useForm'
import { maskCep, maskCpf, maskPhone, states } from '../utils/personalData'
import styles from './CheckoutPage.module.css'

export function CheckoutPage() {
  const { lines, totals, dispatch } = useCart()
  const navigate = useNavigate()
  const { customer, openDialog } = useAuth()
  const { form, errors, update, bind, fillEmpty, submit } = useForm(
    { ...emptyForm, ...customer },
    validateCheckout,
  )

  // Entrar na conta durante o pedido completa os campos que faltam.
  const [filledFor, setFilledFor] = useState(customer?.email)
  if (customer && customer.email !== filledFor) {
    setFilledFor(customer.email)
    fillEmpty(customer)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!submit(event)) return
    const payment = paymentMethods.find(({ id }) => id === form.pagamento)?.label ?? ''
    const order = createOrder(lines, totals, payment)
    if (customer) saveOrder(customer.email, order)
    void navigate('/pedido/confirmado', { replace: true, state: order })
    dispatch({ type: 'clear' })
  }

  function renderInput(
    field: CheckoutField,
    label: string,
    props: Partial<ComponentProps<typeof TextField>> = {},
  ) {
    return <TextField {...props} {...bind(field)} label={label} />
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
        Esta loja é uma demonstração. Nada é enviado nem cobrado.{' '}
        {customer
          ? 'Só o resumo do pedido fica salvo na sua conta, neste navegador.'
          : 'Os dados deste pedido não ficam salvos.'}
      </p>
      {!customer && (
        <p className={styles.notice}>
          Já tem conta?{' '}
          <button type="button" className="link-button" onClick={openDialog}>
            Entre para preencher seus dados
          </button>
        </p>
      )}
      <form className={styles.layout} onSubmit={handleSubmit} noValidate>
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
              <Field name="estado" label="Estado" error={errors.estado}>
                {(control) => (
                  <select
                    {...control}
                    value={form.estado}
                    autoComplete="address-level1"
                    onChange={(event) => update('estado', event.target.value)}
                  >
                    <option value="">Selecione</option>
                    {states.map((state) => (
                      <option key={state}>{state}</option>
                    ))}
                  </select>
                )}
              </Field>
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
            {errors.pagamento && (
              <FieldError id="pagamento-erro">{errors.pagamento}</FieldError>
            )}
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
