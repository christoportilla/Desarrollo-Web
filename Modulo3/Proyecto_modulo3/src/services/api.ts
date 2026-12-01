import type { Disco } from '../types'

const API_URL = `${import.meta.env.BASE_URL}api/discos.json`

export async function obtenerDiscos(): Promise<Disco[]> {
  const respuesta = await fetch(API_URL)
  if (!respuesta.ok) {
    throw new Error('No se pudo cargar el catálogo')
  }
  return respuesta.json()
}
