import { useState } from 'react'
import AuthCard from './components/AuthCard'
import StudentDashboard from './components/StudentDashboard'
import './App.css'

function App() {
  const [view, setView] = useState('login')

  if (view === 'students') {
    return <StudentDashboard onLogout={() => setView('login')} />
  }

  return <AuthCard onAccess={() => setView('students')} />
}

export default App
