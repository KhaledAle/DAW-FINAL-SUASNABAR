import { useState } from 'react'
import { getApiErrorMessage, loginUser, registerUser } from '../services/api'

function Login({ onLogin, initialMessage = '' }) {
  const [isRegistering, setIsRegistering] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState(initialMessage)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    setIsSubmitting(true)

    try {
      const credentials = { username: username.trim(), password }

      if (isRegistering) {
        await registerUser(credentials)
        setIsRegistering(false)
        setPassword('')
        setMessage('Cuenta creada. Ahora puedes iniciar sesión.')
      } else {
        const response = await loginUser(credentials)
        if (!response?.token) {
          throw new Error('El servidor no devolvió un token de acceso.')
        }
        onLogin(response.token)
      }
    } catch (requestError) {
      setError(
        getApiErrorMessage(
          requestError,
          isRegistering
            ? 'No se pudo registrar la cuenta.'
            : 'No se pudo iniciar sesión.',
        ),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  function toggleMode(registering) {
    setIsRegistering(registering)
    setError('')
    setMessage('')
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <div className="brand-mark" aria-hidden="true">U</div>
        <p className="eyebrow">UNCP · GESTIÓN ACADÉMICA</p>
        <h1 id="auth-title">
          {isRegistering ? 'Crear cuenta' : 'Bienvenido'}
        </h1>
        <p className="auth-description">
          {isRegistering
            ? 'Registra una cuenta para gestionar estudiantes.'
            : 'Inicia sesión para continuar con la gestión de estudiantes.'}
        </p>

        <div className="auth-tabs" role="group" aria-label="Tipo de acceso">
          <button
            className={!isRegistering ? 'auth-tab active' : 'auth-tab'}
            type="button"
            aria-pressed={!isRegistering}
            onClick={() => toggleMode(false)}
          >
            Iniciar sesión
          </button>
          <button
            className={isRegistering ? 'auth-tab active' : 'auth-tab'}
            type="button"
            aria-pressed={isRegistering}
            onClick={() => toggleMode(true)}
          >
            Registrarse
          </button>
        </div>

        {message && <p className="notice success" role="status">{message}</p>}
        {error && <p className="notice error" role="alert">{error}</p>}

        <form className="form-stack" onSubmit={handleSubmit}>
          <label className="field">
            <span>Usuario</span>
            <input
              autoComplete="username"
              name="username"
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Ingresa tu usuario"
              required
              value={username}
            />
          </label>
          <label className="field">
            <span>Contraseña</span>
            <input
              autoComplete={isRegistering ? 'new-password' : 'current-password'}
              name="password"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Ingresa tu contraseña"
              required
              type="password"
              value={password}
            />
          </label>
          <button className="button button-primary auth-submit" disabled={isSubmitting}>
            {isSubmitting
              ? 'Procesando...'
              : isRegistering
                ? 'Crear cuenta'
                : 'Iniciar sesión'}
          </button>
        </form>

        <p className="auth-footnote">
          Aplicación de gestión de estudiantes · Facultad de Ingeniería de Sistemas
        </p>
      </section>
    </main>
  )
}

export default Login
