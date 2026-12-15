import { useState } from 'react'
import AuthCard from './components/AuthCard'
import StudentDashboard from './components/StudentDashboard'
import './App.css'

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token'))

  const handleLogin = (newToken) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
  }

  if (token) {
    return <StudentDashboard onLogout={handleLogout} />
  }

  return <AuthCard onLogin={handleLogin} />
}

export default App
