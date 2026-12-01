import { useState } from 'react'
import { useAuth, useCart } from '../context/hooks'
import { formatearPrecio } from '../utils/formato'

interface Props {
  onCerrar: () => void
}

export default function OrderSummary({ onCerrar }: Props) {
  const { usuarioActual } = useAuth()
  const { items, total, totalItems, vaciar } = useCart()
  const [confirmado, setConfirmado] = useState(false)

  const confirmar = () => {
    setConfirmado(true)
    vaciar()
  }

  return (
    <div className="modal-fondo" onClick={onCerrar}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {confirmado ? (
          <div className="modal-exito">
            <div className="check">✓</div>
            <h2>¡Gracias por tu compra, {usuarioActual?.nombre}!</h2>
            <p>Tu pedido fue registrado con éxito.</p>
            <button className="boton boton-primario" onClick={onCerrar}>
              Seguir explorando
            </button>
          </div>
        ) : (
          <>
            <h2>Resumen de tu pedido</h2>
            <p className="modal-subtitulo">
              {totalItems} {totalItems === 1 ? 'vinilo' : 'vinilos'}
            </p>
            <table className="resumen">
              <thead>
                <tr>
                  <th>Disco</th>
                  <th>Cant.</th>
                  <th>Precio</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {items.map(({ disco, cantidad }) => (
                  <tr key={disco.id}>
                    <td>
                      <strong>{disco.album}</strong>
                      <span>
                        {disco.artista} · {disco.anio}
                      </span>
                    </td>
                    <td>{cantidad}</td>
                    <td>{formatearPrecio(disco.precio)}</td>
                    <td>{formatearPrecio(disco.precio * cantidad)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="fila-total fila-total-grande">
              <span>Total a pagar</span>
              <strong>{formatearPrecio(total)}</strong>
            </div>
            <div className="modal-acciones">
              <button className="boton boton-secundario" onClick={onCerrar}>
                Volver
              </button>
              <button className="boton boton-primario" onClick={confirmar}>
                Confirmar pedido
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
