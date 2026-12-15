import { useState } from 'react'
import AuthCard from './components/AuthCard'
import './App.css'

function App() {
  const [view, setView] = useState('login')

  if (view === 'students') {
    return (
      <main className="coming-soon">
        <div className="coming-soon__icon">✓</div>
        <p className="eyebrow">Acceso listo</p>
        <h1>Panel de estudiantes</h1>
        <p>La gestión de estudiantes estará disponible en el siguiente paso.</p>
        <button className="button button--secondary" onClick={() => setView('login')}>
          Volver al inicio
        </button>
      </main>
    )
  }

  return <AuthCard onAccess={() => setView('students')} />
}

export default App
