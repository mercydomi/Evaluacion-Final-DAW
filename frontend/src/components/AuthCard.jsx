import { useState } from 'react'
import api, { getApiError } from '../api'

function AuthCard({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ username: '', password: '' })
  const isLogin = mode === 'login'

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      if (isLogin) {
        const response = await api.post('/login', form)
        onLogin(response.data.token)
      } else {
        await api.post('/register', form)
        setMessage('Usuario registrado correctamente. Ahora puedes iniciar sesión.')
        setMode('login')
        setForm({ username: form.username, password: '' })
      }
    } catch (requestError) {
      setError(getApiError(requestError, isLogin ? 'No se pudo iniciar sesión.' : 'No se pudo registrar el usuario.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-intro">
        <div className="brand-mark">GE</div>
        <p className="eyebrow">Sistema académico</p>
        <h1>Gestiona estudiantes con claridad.</h1>
        <p className="auth-intro__text">
          Organiza la información académica desde un solo lugar, de forma simple y ordenada.
        </p>
        <div className="auth-intro__detail"><span>●</span> Gestión universitaria</div>
      </section>

      <section className="auth-area" aria-labelledby="auth-title">
        <form className="auth-card" onSubmit={handleSubmit}>
          <div className="auth-card__heading">
            <p className="eyebrow">{isLogin ? 'Bienvenido' : 'Nuevo usuario'}</p>
            <h2 id="auth-title">{isLogin ? 'Inicia sesión' : 'Crea tu cuenta'}</h2>
            <p>{isLogin ? 'Ingresa tus datos para continuar.' : 'Completa tus datos para registrarte.'}</p>
          </div>

          {message && <p className="form-message">{message}</p>}
          {error && <p className="form-error">{error}</p>}

          <label className="field">
            <span>Usuario</span>
            <input name="username" value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} placeholder="Tu usuario" autoComplete="username" required />
          </label>

          <label className="field">
            <span>Contraseña</span>
            <input name="password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Tu contraseña" autoComplete={isLogin ? 'current-password' : 'new-password'} minLength="6" required />
          </label>

          <button className="button button--primary" type="submit">
            {loading ? 'Procesando...' : isLogin ? 'Ingresar al panel' : 'Registrarme'}
          </button>

          <p className="auth-switch">
            {isLogin ? '¿Aún no tienes una cuenta?' : '¿Ya tienes una cuenta?'}{' '}
            <button type="button" disabled={loading} onClick={() => { setMode(isLogin ? 'register' : 'login'); setMessage(''); setError('') }}>
              {isLogin ? 'Regístrate' : 'Inicia sesión'}
            </button>
          </p>
        </form>
      </section>
    </main>
  )
}

export default AuthCard
