import { useState, type ReactNode } from 'react'
import type { Disco, ItemCarrito } from '../types'
import { CartContext } from './contexts'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([])

  const agregar = (disco: Disco) => {
    setItems((actuales) => {
      const existe = actuales.find((item) => item.disco.id === disco.id)
      if (existe) {
        return actuales.map((item) =>
          item.disco.id === disco.id ? { ...item, cantidad: item.cantidad + 1 } : item,
        )
      }
      return [...actuales, { disco, cantidad: 1 }]
    })
  }

  const cambiarCantidad = (id: number, cantidad: number) => {
    if (cantidad <= 0) {
      quitar(id)
      return
    }
    setItems((actuales) =>
      actuales.map((item) => (item.disco.id === id ? { ...item, cantidad } : item)),
    )
  }

  const quitar = (id: number) => {
    setItems((actuales) => actuales.filter((item) => item.disco.id !== id))
  }

  const vaciar = () => setItems([])

  const totalItems = items.reduce((suma, item) => suma + item.cantidad, 0)
  const total = items.reduce((suma, item) => suma + item.cantidad * item.disco.precio, 0)

  return (
    <CartContext.Provider
      value={{ items, totalItems, total, agregar, cambiarCantidad, quitar, vaciar }}
    >
      {children}
    </CartContext.Provider>
  )
}
