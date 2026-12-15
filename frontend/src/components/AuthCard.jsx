import { useState } from 'react'

function AuthCard({ onAccess }) {
  const [mode, setMode] = useState('login')
  const [message, setMessage] = useState('')
  const isLogin = mode === 'login'

  const handleSubmit = (event) => {
    event.preventDefault()
    if (isLogin) {
      onAccess()
      return
    }

    setMessage('Registro preparado para conectarse con el backend.')
    setMode('login')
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

          <label className="field">
            <span>Usuario</span>
            <input name="username" placeholder="Tu usuario" autoComplete="username" required />
          </label>

          <label className="field">
            <span>Contraseña</span>
            <input name="password" type="password" placeholder="Tu contraseña" autoComplete={isLogin ? 'current-password' : 'new-password'} minLength="6" required />
          </label>

          <button className="button button--primary" type="submit">
            {isLogin ? 'Ingresar al panel' : 'Registrarme'}
          </button>

          <p className="auth-switch">
            {isLogin ? '¿Aún no tienes una cuenta?' : '¿Ya tienes una cuenta?'}{' '}
            <button type="button" onClick={() => { setMode(isLogin ? 'register' : 'login'); setMessage('') }}>
              {isLogin ? 'Regístrate' : 'Inicia sesión'}
            </button>
          </p>
        </form>
      </section>
    </main>
  )
}

export default AuthCard
