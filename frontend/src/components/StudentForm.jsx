import { useEffect, useState } from 'react'

const emptyStudent = {
  codigo: '',
  dni: '',
  nombres: '',
  apellidos: '',
  correo: '',
  carreraProfesional: '',
}

function StudentForm({ student, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyStudent)

  useEffect(() => {
    setForm(student || emptyStudent)
  }, [student])

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const saved = await onSubmit(form)
    if (saved) {
      setForm(emptyStudent)
    }
  }

  return (
    <section className="panel form-panel">
      <div className="panel__heading">
        <h2>{student ? 'Editar estudiante' : 'Nuevo estudiante'}</h2>
        <p>Completa los datos solicitados.</p>
      </div>

      <form className="student-form" onSubmit={handleSubmit}>
        <label><span>Código</span><input name="codigo" value={form.codigo} onChange={handleChange} placeholder="Ej. 2026001" required /></label>
        <label><span>DNI</span><input name="dni" value={form.dni} onChange={handleChange} placeholder="8 dígitos" inputMode="numeric" pattern="[0-9]{8}" required /></label>
        <label><span>Nombres</span><input name="nombres" value={form.nombres} onChange={handleChange} required /></label>
        <label><span>Apellidos</span><input name="apellidos" value={form.apellidos} onChange={handleChange} required /></label>
        <label><span>Correo electrónico</span><input name="correo" type="email" value={form.correo} onChange={handleChange} placeholder="correo@ejemplo.com" required /></label>
        <label><span>Carrera profesional</span><input name="carreraProfesional" value={form.carreraProfesional} onChange={handleChange} required /></label>
        <div className="form-actions">
          {student && <button className="text-button" type="button" onClick={onCancel}>Cancelar</button>}
          <button className="button button--primary" type="submit">{student ? 'Guardar cambios' : 'Registrar estudiante'}</button>
        </div>
      </form>
    </section>
  )
}

export default StudentForm
