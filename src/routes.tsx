import type { RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { AboutPage } from './pages/AboutPage'
import { ErrorPage } from './pages/ErrorPage'
import { HomePage } from './pages/HomePage'
import { AccountPage } from './pages/AccountPage'
import { CartPage } from './pages/CartPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { ConfirmationPage } from './pages/ConfirmationPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProductPage } from './pages/ProductPage'
import { QuotePage } from './pages/QuotePage'

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'produtos/:slug', element: <ProductPage /> },
          { path: 'carrinho', element: <CartPage /> },
          { path: 'pedido', element: <CheckoutPage /> },
          { path: 'pedido/confirmado', element: <ConfirmationPage /> },
          { path: 'orcamento/:slug', element: <QuotePage /> },
          { path: 'conta', element: <AccountPage /> },
          { path: 'sobre', element: <AboutPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]
