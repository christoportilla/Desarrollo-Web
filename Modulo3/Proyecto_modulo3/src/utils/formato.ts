export const NOMBRE_TIENDA = 'Rock Retro Store'

export function formatearPrecio(valor: number): string {
  return `S/ ${valor.toFixed(2)}`
}

export function obtenerDecada(anio: number): number {
  return Math.floor(anio / 10) * 10
}

export function nombreDecada(decada: number): string {
  return decada < 2000 ? `Años ${String(decada).slice(2)}` : `${decada}s`
}
