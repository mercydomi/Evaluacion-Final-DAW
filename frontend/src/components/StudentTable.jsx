function StudentTable({ students, loading, onEdit, onDelete }) {
  return (
    <section className="panel table-panel">
      <div className="panel__heading">
        <h2>Listado de estudiantes</h2>
        <p>Información registrada en el sistema.</p>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Estudiante</th>
              <th>DNI</th>
              <th>Correo</th>
              <th>Carrera</th>
              <th aria-label="Acciones"></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="empty-state" colSpan="6">Cargando estudiantes...</td></tr>
            ) : students.length === 0 ? (
              <tr><td className="empty-state" colSpan="6">Aún no hay estudiantes registrados.</td></tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td><strong>{student.codigo}</strong></td>
                  <td>{student.nombres} {student.apellidos}</td>
                  <td>{student.dni}</td>
                  <td>{student.correo}</td>
                  <td>{student.carreraProfesional}</td>
                  <td className="row-actions">
                    <button onClick={() => onEdit(student)}>Editar</button>
                    <button className="delete" onClick={() => onDelete(student)}>Eliminar</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default StudentTable
