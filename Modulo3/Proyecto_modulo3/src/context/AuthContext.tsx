import { useState, type ReactNode } from 'react'
import type { Usuario } from '../types'
import { AuthContext } from './contexts'

const CLAVE_USUARIOS = 'rrs_usuarios'
const CLAVE_SESION = 'rrs_sesion'

function leerUsuarios(): Usuario[] {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_USUARIOS) ?? '[]')
  } catch {
    return []
  }
}

function leerSesion(): Usuario | null {
  const usuario = localStorage.getItem(CLAVE_SESION)
  if (!usuario) return null
  return leerUsuarios().find((u) => u.usuario === usuario) ?? null
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuarioActual, setUsuarioActual] = useState<Usuario | null>(leerSesion)

  const registrar = (nuevo: Usuario) => {
    const usuarios = leerUsuarios()
    const existe = usuarios.some(
      (u) => u.usuario.toLowerCase() === nuevo.usuario.toLowerCase(),
    )
    if (existe) return 'Ese usuario ya está registrado'
    localStorage.setItem(CLAVE_USUARIOS, JSON.stringify([...usuarios, nuevo]))
    return null
  }

  const iniciarSesion = (usuario: string, password: string) => {
    const encontrado = leerUsuarios().find(
      (u) => u.usuario.toLowerCase() === usuario.toLowerCase() && u.password === password,
    )
    if (!encontrado) return 'Usuario o contraseña incorrectos'
    localStorage.setItem(CLAVE_SESION, encontrado.usuario)
    setUsuarioActual(encontrado)
    return null
  }

  const cerrarSesion = () => {
    localStorage.removeItem(CLAVE_SESION)
    setUsuarioActual(null)
  }

  return (
    <AuthContext.Provider value={{ usuarioActual, registrar, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  )
}
