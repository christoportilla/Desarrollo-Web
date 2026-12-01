import { useAuth, useCart } from '../context/hooks'
import { NOMBRE_TIENDA } from '../utils/formato'

interface Props {
  onAbrirCarrito: () => void
}

export default function Navbar({ onAbrirCarrito }: Props) {
  const { usuarioActual, cerrarSesion } = useAuth()
  const { totalItems } = useCart()

  return (
    <header className="navbar">
      <div className="navbar-contenido">
        <a href="#inicio" className="marca">
          <span className="vinilo vinilo-pequeno" />
          {NOMBRE_TIENDA}
        </a>
        <div className="navbar-acciones">
          <span className="saludo">Hola, {usuarioActual?.nombre}</span>
          <button className="boton boton-texto" onClick={cerrarSesion}>
            Salir
          </button>
          <button className="boton-carrito" onClick={onAbrirCarrito} aria-label="Abrir carrito">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 7h12l-1 13H7L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            {totalItems > 0 && <span className="contador">{totalItems}</span>}
          </button>
        </div>
      </div>
    </header>
  )
}
