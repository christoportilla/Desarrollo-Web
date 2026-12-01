import { createContext } from 'react'
import type { Disco, ItemCarrito, Usuario } from '../types'

export interface AuthContextType {
  usuarioActual: Usuario | null
  registrar: (nuevo: Usuario) => string | null
  iniciarSesion: (usuario: string, password: string) => string | null
  cerrarSesion: () => void
}

export interface CartContextType {
  items: ItemCarrito[]
  totalItems: number
  total: number
  agregar: (disco: Disco) => void
  cambiarCantidad: (id: number, cantidad: number) => void
  quitar: (id: number) => void
  vaciar: () => void
}

export const AuthContext = createContext<AuthContextType | null>(null)

export const CartContext = createContext<CartContextType | null>(null)
