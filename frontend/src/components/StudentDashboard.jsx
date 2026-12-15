import { useState } from 'react'
import StudentForm from './StudentForm'
import StudentTable from './StudentTable'

function StudentDashboard({ onLogout }) {
  const [editingStudent, setEditingStudent] = useState(null)
  const [notice, setNotice] = useState('')
  const students = []

  const handleSubmit = () => {
    setNotice('Formulario listo para conectarse con el servicio de estudiantes.')
    setEditingStudent(null)
  }

  const handleDelete = (student) => {
    if (window.confirm(`¿Eliminar a ${student.nombres} ${student.apellidos}?`)) {
      setNotice('La eliminación se enviará al servicio de estudiantes.')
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

        <section className="dashboard-grid">
          <StudentForm
            student={editingStudent}
            onSubmit={handleSubmit}
            onCancel={() => setEditingStudent(null)}
          />
          <StudentTable students={students} onEdit={setEditingStudent} onDelete={handleDelete} />
        </section>
      </section>
    </main>
  )
}

export default StudentDashboard
