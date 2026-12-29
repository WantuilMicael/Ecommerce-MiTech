import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { expect, it, vi } from 'vitest'
import { AuthProvider } from './auth/AuthProvider'
import { CartProvider } from './cart/CartProvider'
import { products } from './data/products'
import { ErrorPage } from './pages/ErrorPage'
import { routes } from './routes'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <AuthProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </AuthProvider>,
  )
  return { router, user: userEvent.setup() }
}

const heading = (name: string) => screen.findByRole('heading', { level: 1, name })

it('filtra os produtos pela busca e permite limpar os filtros', async () => {
  const { user } = renderAt('/')
  await user.type(screen.getByLabelText('Buscar'), 'geladeira')
  expect(screen.getByText('Nenhum item corresponde a esses filtros.')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Limpar filtros' }))
  expect(screen.getAllByRole('article')).toHaveLength(products.length)
})

it('mostra página não encontrada para rota ou produto inexistente', async () => {
  renderAt('/produtos/nao-existe')
  expect(await heading('Página não encontrada')).toBeVisible()
})

it('volta ao início ao abrir a confirmação sem pedido', async () => {
  const { router } = renderAt('/pedido/confirmado')
  await screen.findByLabelText('Buscar')
  expect(router.state.location.pathname).toBe('/')
})

it('aponta os erros e leva o foco ao primeiro campo inválido', async () => {
  localStorage.setItem('mitech:carrinho', '[{"slug":"notebook-xps-13","quantity":1}]')
  const { user } = renderAt('/pedido')
  await user.click(screen.getByRole('button', { name: 'Enviar pedido' }))
  expect(screen.getByLabelText('Nome completo')).toHaveFocus()
  expect(screen.getByLabelText('CPF')).toHaveAccessibleDescription(/CPF válido/)
})

it('compra um produto do início ao fim, sem pedir dados do cartão', async () => {
  const { router, user } = renderAt('/produtos/notebook-xps-13')
  await user.click(screen.getByRole('button', { name: 'Adicionar ao carrinho' }))
  await heading('Carrinho')
  await user.selectOptions(screen.getByLabelText('Quantidade de Notebook XPS 13'), '2')
  expect(within(screen.getByLabelText('Resumo')).getByText(/25\.398,00/)).toBeVisible()
  await user.click(screen.getByRole('link', { name: 'Fazer pedido' }))
  await heading('Fazer pedido')

  const values = {
    'Nome completo': 'Cliente Teste',
    CPF: '52998224725',
    'E-mail': 'cliente@exemplo.com',
    Telefone: '22999998888',
    CEP: '27900555',
    Rua: 'Rua Teste',
    Número: '10',
    Bairro: 'Centro',
    Cidade: 'Macaé',
  }
  for (const [label, value] of Object.entries(values)) {
    await user.type(screen.getByLabelText(label), value)
  }
  await user.selectOptions(screen.getByLabelText('Estado'), 'RJ')
  await user.click(screen.getByLabelText('Cartão de crédito'))
  expect(
    screen.queryByLabelText(/número do cartão|validade|cvv/i),
  ).not.toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Enviar pedido' }))

  await heading('Pedido enviado')
  expect(screen.getByText(/MT-\d{6}/)).toBeVisible()
  expect(screen.getByRole('link', { name: 'Carrinho (0)' })).toBeVisible()
  const { pathname, search, state } = router.state.location
  expect(pathname + search).toBe('/pedido/confirmado')
  expect(JSON.stringify(state)).not.toMatch(/52998224725|529\.982|cliente@/)
  expect(localStorage.getItem('mitech:pedidos')).toBeNull()
})

it.each([
  ['estrutura-de-redes', 'Estrutura de redes'],
  ['configuracao-de-servidores', 'Configuração de servidores'],
  ['configuracao-de-estacoes-de-trabalho', 'Configuração de estações de trabalho'],
])('solicita orçamento de %s, sem preço nem carrinho', async (slug, name) => {
  const { user } = renderAt(`/produtos/${slug}`)
  await heading(name)
  expect(screen.queryByText(/R\$/)).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Adicionar ao carrinho' })).toBeNull()
  await user.click(screen.getByRole('link', { name: 'Solicitar orçamento' }))
  await heading('Solicitar orçamento')

  const submit = screen.getByRole('button', { name: 'Solicitar orçamento' })
  await user.click(submit)
  expect(screen.getByLabelText('Nome completo')).toHaveFocus()

  await user.type(screen.getByLabelText('Nome completo'), 'Cliente Teste')
  await user.type(screen.getByLabelText('E-mail'), 'cliente@exemplo.com')
  await user.type(screen.getByLabelText('Telefone'), '22999998888')
  await user.type(screen.getByLabelText('O que você precisa?'), '10 pontos')
  await user.click(submit)
  expect(await heading('Orçamento solicitado')).toHaveFocus()
})

it('não abre orçamento para item com preço', async () => {
  renderAt('/orcamento/notebook-xps-13')
  expect(await heading('Página não encontrada')).toBeVisible()
})

it('apresenta missão, valores e contato fictício na página Sobre', async () => {
  renderAt('/sobre')
  await heading('Sobre a MiTech')
  expect(screen.getByRole('region', { name: 'Nossa missão' })).toBeVisible()
  const values = within(screen.getByRole('region', { name: 'Nossos valores' }))
  expect(values.getAllByRole('listitem')).toHaveLength(4)
  const contact = within(screen.getByRole('region', { name: 'Contato' }))
  expect(contact.getByText('(22) 0000-0000')).toBeVisible()
  expect(contact.getByText('contato@mitech.example')).toBeVisible()
})

it('atualiza o carrinho quando outra aba o altera', async () => {
  renderAt('/')
  localStorage.setItem('mitech:carrinho', '[{"slug":"notebook-xps-13","quantity":3}]')
  window.dispatchEvent(new StorageEvent('storage', { key: 'mitech:carrinho' }))
  expect(await screen.findByRole('link', { name: 'Carrinho (3)' })).toBeVisible()
})

it('mostra uma página em português quando ocorre um erro', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  const Broken = () => {
    throw new Error('falha de teste')
  }
  const router = createMemoryRouter([
    { element: <Broken />, errorElement: <ErrorPage />, path: '/' },
  ])
  render(<RouterProvider router={router} />)
  expect(await heading('Esta página não abriu')).toBeVisible()
})

it('separa produtos de serviços e leva o foco à página aberta', async () => {
  const { user } = renderAt('/')
  const group = (name: string) => within(screen.getByRole('region', { name }))
  expect(group('Produtos').getAllByRole('article')).toHaveLength(3)
  expect(group('Serviços').getAllByRole('article')).toHaveLength(4)
  await user.click(screen.getByRole('link', { name: 'Estrutura de redes' }))
  await heading('Estrutura de redes')
  expect(screen.getByRole('main')).toHaveFocus()
})

it('filtra pela categoria ligada ao cabo', async () => {
  const { router, user } = renderAt('/')
  const option = screen.getByRole('button', { name: 'Notebooks' })
  await user.click(option)
  expect(option).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getAllByRole('article')).toHaveLength(2)
  expect(router.state.location.search).toBe('?categoria=notebooks')
})
