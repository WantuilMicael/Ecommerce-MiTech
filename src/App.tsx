import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { CartProvider } from './cart/CartProvider'
import { routes } from './routes'

const router = createBrowserRouter(routes)

export function App() {
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  )
}
