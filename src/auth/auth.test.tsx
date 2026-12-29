import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { describe, expect, it, vi } from 'vitest'
import { CartProvider } from '../cart/CartProvider'
import { routes } from '../routes'
import { emptySignup, hideCpf, validateSignup, type SignupForm } from './account'
import { createAccount, loadSession, openSession } from './accountStorage'
import { AuthProvider } from './AuthProvider'

const signup: SignupForm = {
  nome: 'Cliente Teste',
  cpf: '529.982.247-25',
  email: 'Cliente@Exemplo.com',
  senha: 'senha-de-teste',
  confirmarSenha: 'senha-de-teste',
  rua: 'Rua Teste',
  numero: '10',
  bairro: 'Centro',
  cidade: 'Macaé',
  estado: 'RJ',
  cep: '00000-000',
}

function renderAt(path: string) {
  render(
    <AuthProvider>
      <CartProvider>
        <RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />
      </CartProvider>
    </AuthProvider>,
  )
  return userEvent.setup()
}

const navigation = () => within(screen.getByRole('navigation', { name: 'Principal' }))

describe('validação do cadastro', () => {
  it('exige todos os campos', () => {
    expect(Object.keys(validateSignup(emptySignup)).sort()).toEqual(
      Object.keys(emptySignup).sort(),
    )
  })

  it('aceita um cadastro completo', () => {
    expect(validateSignup(signup)).toEqual({})
  })

  it('recusa senha curta e confirmação diferente', () => {
    const errors = validateSignup({ ...signup, senha: 'curta' })
    expect(errors).toEqual({
      senha: 'Crie uma senha com pelo menos 8 caracteres.',
      confirmarSenha: 'As senhas não são iguais.',
    })
  })
})

it('mostra só parte do CPF', () => {
  expect(hideCpf('529.982.247-25')).toBe('***.982.247-**')
})

describe('contas salvas no navegador', () => {
  it('não guarda a senha em texto', async () => {
    await createAccount(signup)
    expect(JSON.stringify({ ...localStorage })).not.toContain(signup.senha)
  })

  it('recusa e-mail ou CPF repetido', async () => {
    await createAccount(signup)
    expect(await createAccount({ ...signup, email: 'cliente@exemplo.com' })).toEqual({
      errors: { email: 'Já existe uma conta com este e-mail.' },
    })
    expect(await createAccount({ ...signup, email: 'outro@exemplo.com' })).toEqual({
      errors: { cpf: 'Já existe uma conta com este CPF.' },
    })
  })

  it('só abre a sessão com e-mail e senha corretos', async () => {
    await createAccount(signup)
    expect(await openSession({ email: 'nao@existe.com', senha: signup.senha })).toBeNull()
    expect(await openSession({ email: signup.email, senha: 'errada' })).toBeNull()
    const customer = await openSession({ email: signup.email, senha: signup.senha })
    expect(customer?.nome).toBe('Cliente Teste')
  })

  it('ignora dados salvos inválidos', () => {
    localStorage.setItem('mitech:contas', '[null, {"customer":{}}]')
    localStorage.setItem('mitech:sessao', 'cliente@exemplo.com')
    expect(loadSession()).toBeNull()
  })
})

it('cadastra pelo modal, sai e entra novamente', async () => {
  const user = renderAt('/conta')
  await user.click(navigation().getByRole('button', { name: 'Entrar' }))
  await user.click(
    within(screen.getByRole('dialog', { name: 'Entrar' })).getByRole('button', {
      name: 'Criar conta',
    }),
  )
  let dialog = within(screen.getByRole('dialog', { name: 'Criar conta' }))
  await user.click(dialog.getByRole('button', { name: 'Criar conta' }))
  expect(dialog.getByLabelText('Nome')).toHaveFocus()

  const values = {
    Nome: signup.nome,
    CPF: '52998224725',
    'E-mail': signup.email,
    Senha: signup.senha,
    'Confirmar senha': signup.senha,
    Rua: signup.rua,
    Nº: signup.numero,
    Bairro: signup.bairro,
    Cidade: signup.cidade,
    CEP: '00000000',
  }
  for (const [label, value] of Object.entries(values)) {
    await user.type(dialog.getByLabelText(label), value)
  }
  await user.selectOptions(dialog.getByLabelText('UF'), 'RJ')
  await user.click(dialog.getByRole('button', { name: 'Criar conta' }))

  expect(await screen.findByText('***.982.247-**')).toBeVisible()
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(navigation().getByRole('link', { name: 'Minha conta' })).toBeVisible()
  expect(screen.getByRole('main')).toHaveFocus()

  await user.click(screen.getByRole('button', { name: 'Sair' }))
  await user.click(navigation().getByRole('button', { name: 'Entrar' }))
  dialog = within(screen.getByRole('dialog', { name: 'Entrar' }))
  await user.type(dialog.getByLabelText('E-mail'), 'cliente@exemplo.com')
  await user.type(dialog.getByLabelText('Senha'), 'senha-errada')
  await user.click(dialog.getByRole('button', { name: 'Entrar' }))
  expect(await dialog.findByText('E-mail ou senha incorretos.')).toBeVisible()

  await user.clear(dialog.getByLabelText('Senha'))
  await user.type(dialog.getByLabelText('Senha'), signup.senha)
  await user.click(dialog.getByRole('button', { name: 'Entrar' }))
  expect(await screen.findByText('***.982.247-**')).toBeVisible()
})

it('exclui a conta e os dados salvos, após confirmação', async () => {
  await createAccount(signup)
  vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValueOnce(true)
  const user = renderAt('/conta')
  await user.click(screen.getByRole('button', { name: 'Excluir conta' }))
  expect(screen.getByText('***.982.247-**')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Excluir conta' }))
  await waitFor(() => expect(navigation().getByRole('button')).toBeVisible())
  expect(localStorage.getItem('mitech:contas')).toBe('[]')
  expect(localStorage.getItem('mitech:sessao')).toBeNull()
})

it('entrar durante o pedido completa os campos sem apagar o que foi digitado', async () => {
  await createAccount(signup)
  localStorage.removeItem('mitech:sessao')
  localStorage.setItem('mitech:carrinho', '[{"slug":"notebook-xps-13","quantity":1}]')
  const user = renderAt('/pedido')
  await user.type(screen.getByLabelText('Nome completo'), 'Outro Nome')
  await user.click(
    screen.getByRole('button', { name: 'Entre para preencher seus dados' }),
  )
  const dialog = within(screen.getByRole('dialog', { name: 'Entrar' }))
  await user.type(dialog.getByLabelText('E-mail'), signup.email)
  await user.type(dialog.getByLabelText('Senha'), signup.senha)
  await user.click(dialog.getByRole('button', { name: 'Entrar' }))
  await waitFor(() => expect(screen.getByLabelText('Rua')).toHaveValue('Rua Teste'))
  expect(screen.getByLabelText('CPF')).toHaveValue('529.982.247-25')
  expect(screen.getByLabelText('Nome completo')).toHaveValue('Outro Nome')
})

it('abre o pedido já preenchido para quem entrou na conta', async () => {
  await createAccount(signup)
  localStorage.setItem('mitech:carrinho', '[{"slug":"notebook-xps-13","quantity":1}]')
  renderAt('/pedido')
  expect(screen.getByLabelText('CEP')).toHaveValue('00000-000')
  expect(screen.queryByText(/Já tem conta/)).not.toBeInTheDocument()
})

it('mostra na conta o pedido feito e o apaga junto com ela', async () => {
  await createAccount(signup)
  localStorage.setItem('mitech:carrinho', '[{"slug":"notebook-xps-13","quantity":2}]')
  const user = renderAt('/pedido')
  await user.type(screen.getByLabelText('Telefone'), '22999998888')
  await user.click(screen.getByLabelText('Pix'))
  await user.click(screen.getByRole('button', { name: 'Enviar pedido' }))
  await user.click(await screen.findByRole('link', { name: 'Ver meus pedidos' }))

  const orders = within(await screen.findByRole('region', { name: 'Meus pedidos' }))
  expect(orders.getByRole('heading', { name: /Pedido MT-\d{6}/ })).toBeVisible()
  expect(orders.getByText('2 x Notebook XPS 13')).toBeVisible()
  expect(localStorage.getItem('mitech:pedidos')).not.toMatch(/529\.982|99999|Rua Teste/)

  vi.spyOn(window, 'confirm').mockReturnValue(true)
  await user.click(screen.getByRole('button', { name: 'Excluir conta' }))
  expect(localStorage.getItem('mitech:pedidos')).toBe('[]')
})
