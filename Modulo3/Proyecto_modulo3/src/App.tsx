import { CartProvider } from './context/CartContext'
import { useAuth } from './context/hooks'
import Login from './pages/Login'
import Store from './pages/Store'

export default function App() {
  const { usuarioActual } = useAuth()

  if (!usuarioActual) return <Login />

  return (
    <CartProvider key={usuarioActual.usuario}>
      <Store />
    </CartProvider>
  )
}
