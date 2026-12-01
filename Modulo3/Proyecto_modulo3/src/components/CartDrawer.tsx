import { useCart } from '../context/hooks'
import { formatearPrecio } from '../utils/formato'

interface Props {
  abierto: boolean
  onCerrar: () => void
  onComprar: () => void
}

export default function CartDrawer({ abierto, onCerrar, onComprar }: Props) {
  const { items, total, cambiarCantidad, quitar } = useCart()

  return (
    <>
      <div className={abierto ? 'fondo visible' : 'fondo'} onClick={onCerrar} />
      <aside className={abierto ? 'carrito abierto' : 'carrito'} aria-hidden={!abierto}>
        <div className="carrito-cabecera">
          <h2>Tu carrito</h2>
          <button className="boton-cerrar" onClick={onCerrar} aria-label="Cerrar carrito">
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <p className="carrito-vacio">Tu carrito está vacío.</p>
        ) : (
          <ul className="carrito-lista">
            {items.map(({ disco, cantidad }) => (
              <li key={disco.id} className="carrito-item">
                <img src={disco.imagen} alt={disco.album} />
                <div className="carrito-item-info">
                  <strong>{disco.album}</strong>
                  <span>{disco.artista}</span>
                  <div className="cantidad">
                    <button onClick={() => cambiarCantidad(disco.id, cantidad - 1)}>−</button>
                    <span>{cantidad}</span>
                    <button onClick={() => cambiarCantidad(disco.id, cantidad + 1)}>+</button>
                  </div>
                </div>
                <div className="carrito-item-precio">
                  <span>{formatearPrecio(disco.precio * cantidad)}</span>
                  <button className="boton boton-texto" onClick={() => quitar(disco.id)}>
                    Quitar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="carrito-pie">
          <div className="fila-total">
            <span>Total</span>
            <strong>{formatearPrecio(total)}</strong>
          </div>
          <button
            className="boton boton-primario boton-ancho"
            disabled={items.length === 0}
            onClick={onComprar}
          >
            Comprar
          </button>
        </div>
      </aside>
    </>
  )
}
