import { nombreDecada } from '../utils/formato'

interface Props {
  decadas: number[]
  seleccion: number | null
  onSeleccionar: (decada: number | null) => void
}

export default function DecadeFilter({ decadas, seleccion, onSeleccionar }: Props) {
  return (
    <nav className="filtro">
      <button
        className={seleccion === null ? 'chip activo' : 'chip'}
        onClick={() => onSeleccionar(null)}
      >
        Todas
      </button>
      {decadas.map((decada) => (
        <button
          key={decada}
          className={seleccion === decada ? 'chip activo' : 'chip'}
          onClick={() => onSeleccionar(decada)}
        >
          {nombreDecada(decada)}
        </button>
      ))}
    </nav>
  )
}
