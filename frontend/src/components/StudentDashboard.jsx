import { useEffect, useState } from 'react'
import api, { getApiError } from '../api'
import StudentForm from './StudentForm'
import StudentTable from './StudentTable'

function StudentDashboard({ onLogout }) {
  const [editingStudent, setEditingStudent] = useState(null)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  const loadStudents = async () => {
    try {
      setLoading(true)
      const response = await api.get('/students')
      setStudents(response.data)
    } catch (requestError) {
      if (requestError.response?.status === 401) {
        onLogout()
        return
      }
      setError(getApiError(requestError, 'No se pudo cargar la lista de estudiantes.'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStudents()
  }, [])

  const handleSubmit = async (student) => {
    setNotice('')
    setError('')
    try {
      if (editingStudent) {
        await api.put(`/students/${editingStudent.id}`, student)
        setNotice('Estudiante actualizado correctamente.')
      } else {
        await api.post('/students', student)
        setNotice('Estudiante registrado correctamente.')
      }
      setEditingStudent(null)
      await loadStudents()
      return true
    } catch (requestError) {
      setError(getApiError(requestError, 'Revisa los datos ingresados e inténtalo nuevamente.'))
      return false
    }
  }

  const handleDelete = async (student) => {
    if (window.confirm(`¿Eliminar a ${student.nombres} ${student.apellidos}?`)) {
      try {
        setNotice('')
        setError('')
        await api.delete(`/students/${student.id}`)
        setNotice('Estudiante eliminado correctamente.')
        await loadStudents()
      } catch (requestError) {
        setError(getApiError(requestError, 'No se pudo eliminar el estudiante.'))
      }
    }
  }

  return (
    <main className="dashboard">
      <header className="topbar">
        <div className="topbar__brand"><span>GE</span> Gestión de Estudiantes</div>
        <button className="logout-button" onClick={onLogout}>Cerrar sesión</button>
      </header>

      <section className="dashboard__content">
        <div className="dashboard__heading">
          <div>
            <p className="eyebrow">Panel principal</p>
            <h1>Estudiantes</h1>
            <p>Registra y consulta la información académica.</p>
          </div>
          <div className="students-count"><strong>{students.length}</strong><span>registrados</span></div>
        </div>

        {notice && <p className="dashboard-notice">{notice}</p>}
        {error && <p className="dashboard-error">{error}</p>}

        <section className="dashboard-grid">
          <StudentForm
            student={editingStudent}
            onSubmit={handleSubmit}
            onCancel={() => setEditingStudent(null)}
          />
          <StudentTable students={students} loading={loading} onEdit={setEditingStudent} onDelete={handleDelete} />
        </section>
      </section>
    </main>
  )
}

export default StudentDashboard
