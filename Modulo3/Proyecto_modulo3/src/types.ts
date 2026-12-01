export interface Disco {
  id: number
  artista: string
  album: string
  anio: number
  precio: number
  imagen: string
}

export interface Usuario {
  nombre: string
  usuario: string
  password: string
}

export interface ItemCarrito {
  disco: Disco
  cantidad: number
}
