import { useCart } from '../context/hooks'
import type { Disco } from '../types'
import { formatearPrecio } from '../utils/formato'

interface Props {
  disco: Disco
}

export default function AlbumCard({ disco }: Props) {
  const { items, agregar } = useCart()
  const enCarrito = items.find((item) => item.disco.id === disco.id)?.cantidad ?? 0

  return (
    <article className="tarjeta">
      <div className="tarjeta-portada">
        <img src={disco.imagen} alt={`Portada de ${disco.album}`} loading="lazy" />
      </div>
      <div className="tarjeta-info">
        <span className="tarjeta-anio">{disco.anio}</span>
        <h3 title={disco.album}>{disco.album}</h3>
        <p className="tarjeta-artista">{disco.artista}</p>
        <div className="tarjeta-pie">
          <span className="precio">{formatearPrecio(disco.precio)}</span>
          <button className="boton boton-primario boton-pequeno" onClick={() => agregar(disco)}>
            {enCarrito > 0 ? `Agregar (${enCarrito})` : 'Agregar'}
          </button>
        </div>
      </div>
    </article>
  )
}
