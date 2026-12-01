import { useEffect, useMemo, useState } from 'react'
import AlbumCard from '../components/AlbumCard'
import CartDrawer from '../components/CartDrawer'
import DecadeFilter from '../components/DecadeFilter'
import Navbar from '../components/Navbar'
import OrderSummary from '../components/OrderSummary'
import { obtenerDiscos } from '../services/api'
import type { Disco } from '../types'
import { nombreDecada, obtenerDecada } from '../utils/formato'

export default function Store() {
  const [discos, setDiscos] = useState<Disco[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [decadaSeleccionada, setDecadaSeleccionada] = useState<number | null>(null)
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [resumenAbierto, setResumenAbierto] = useState(false)

  useEffect(() => {
    obtenerDiscos()
      .then(setDiscos)
      .catch((e: Error) => setError(e.message))
      .finally(() => setCargando(false))
  }, [])

  const porDecada = useMemo(() => {
    const grupos = new Map<number, Disco[]>()
    discos.forEach((disco) => {
      const decada = obtenerDecada(disco.anio)
      grupos.set(decada, [...(grupos.get(decada) ?? []), disco])
    })
    return [...grupos.entries()]
      .sort(([a], [b]) => a - b)
      .map(([decada, lista]) => ({ decada, lista: lista.sort((a, b) => a.anio - b.anio) }))
  }, [discos])

  const secciones = decadaSeleccionada === null
    ? porDecada
    : porDecada.filter((grupo) => grupo.decada === decadaSeleccionada)

  const abrirResumen = () => {
    setCarritoAbierto(false)
    setResumenAbierto(true)
  }

  return (
    <>
      <Navbar onAbrirCarrito={() => setCarritoAbierto(true)} />

      <section className="hero" id="inicio">
        <h1>Rock en vinilo.</h1>
        <p>Los discos que definieron cada década, desde los 60 hasta hoy.</p>
      </section>

      <DecadeFilter
        decadas={porDecada.map((grupo) => grupo.decada)}
        seleccion={decadaSeleccionada}
        onSeleccionar={setDecadaSeleccionada}
      />

      <main className="catalogo">
        {cargando && <p className="estado">Cargando catálogo…</p>}
        {error && <p className="estado aviso-error">{error}</p>}

        {secciones.map(({ decada, lista }) => (
          <section key={decada} className="decada">
            <div className="decada-cabecera">
              <h2>{nombreDecada(decada)}</h2>
              <span>{lista.length} discos</span>
            </div>
            <div className="grilla">
              {lista.map((disco) => (
                <AlbumCard key={disco.id} disco={disco} />
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="pie">
        © Rock Retro Store {new Date().getFullYear()}. Todos los derechos reservados.
      </footer>

      <CartDrawer
        abierto={carritoAbierto}
        onCerrar={() => setCarritoAbierto(false)}
        onComprar={abrirResumen}
      />

      {resumenAbierto && <OrderSummary onCerrar={() => setResumenAbierto(false)} />}
    </>
  )
}
