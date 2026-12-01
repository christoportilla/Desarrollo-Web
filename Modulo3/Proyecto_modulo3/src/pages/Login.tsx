import { useState, type FormEvent } from 'react'
import { useAuth } from '../context/hooks'
import { NOMBRE_TIENDA } from '../utils/formato'

type Modo = 'login' | 'registro'

export default function Login() {
  const { registrar, iniciarSesion } = useAuth()
  const [modo, setModo] = useState<Modo>('login')
  const [nombre, setNombre] = useState('')
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [confirmar, setConfirmar] = useState('')
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')

  const cambiarModo = (nuevo: Modo) => {
    setModo(nuevo)
    setError('')
    setMensaje('')
    setPassword('')
    setConfirmar('')
  }

  const manejarEnvio = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    setError('')
    setMensaje('')

    if (modo === 'registro') {
      if (!nombre.trim() || !usuario.trim() || !password) {
        setError('Completa todos los campos')
        return
      }
      if (password.length < 4) {
        setError('La contraseña debe tener al menos 4 caracteres')
        return
      }
      if (password !== confirmar) {
        setError('Las contraseñas no coinciden')
        return
      }
      const resultado = registrar({
        nombre: nombre.trim(),
        usuario: usuario.trim(),
        password,
      })
      if (resultado) {
        setError(resultado)
        return
      }
      cambiarModo('login')
      setMensaje('Cuenta creada. Ahora inicia sesión.')
      return
    }

    const resultado = iniciarSesion(usuario.trim(), password)
    if (resultado) setError(resultado)
  }

  return (
    <main className="login">
      <div className="login-card">
        <div className="login-logo">
          <span className="vinilo" />
        </div>
        <h1>{NOMBRE_TIENDA}</h1>
        <p className="login-subtitulo">
          {modo === 'login'
            ? 'Inicia sesión para explorar el catálogo.'
            : 'Crea tu cuenta para empezar a comprar.'}
        </p>

        <div className="segmentado">
          <button
            type="button"
            className={modo === 'login' ? 'activo' : ''}
            onClick={() => cambiarModo('login')}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            className={modo === 'registro' ? 'activo' : ''}
            onClick={() => cambiarModo('registro')}
          >
            Registrarse
          </button>
        </div>

        <form onSubmit={manejarEnvio} className="formulario">
          {modo === 'registro' && (
            <input
              type="text"
              placeholder="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          )}
          <input
            type="text"
            placeholder="Usuario"
            autoComplete="username"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />
          <input
            type="password"
            placeholder="Contraseña"
            autoComplete={modo === 'login' ? 'current-password' : 'new-password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {modo === 'registro' && (
            <input
              type="password"
              placeholder="Confirmar contraseña"
              autoComplete="new-password"
              value={confirmar}
              onChange={(e) => setConfirmar(e.target.value)}
            />
          )}

          {error && <p className="aviso aviso-error">{error}</p>}
          {mensaje && <p className="aviso aviso-ok">{mensaje}</p>}

          <button type="submit" className="boton boton-primario boton-ancho">
            {modo === 'login' ? 'Entrar' : 'Crear cuenta'}
          </button>
        </form>
      </div>
    </main>
  )
}
