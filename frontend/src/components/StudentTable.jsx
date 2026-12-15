function StudentTable({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-state-icon" aria-hidden="true">—</span>
        <h3>Aún no hay estudiantes</h3>
        <p>Cuando registres uno, aparecerá en esta tabla.</p>
      </div>
    )
  }

  return (
    <div className="table-scroll">
      <table className="student-table">
        <thead>
          <tr>
            <th scope="col">Código</th>
            <th scope="col">DNI</th>
            <th scope="col">Nombres</th>
            <th scope="col">Apellidos</th>
            <th scope="col">Correo electrónico</th>
            <th scope="col">Carrera profesional</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td className="student-code">{student.codigo}</td>
              <td>{student.dni}</td>
              <td>{student.nombres}</td>
              <td>{student.apellidos}</td>
              <td>{student.correo}</td>
              <td>{student.carreraProfesional}</td>
              <td>
                <div className="row-actions">
                  <button
                    className="button button-small button-secondary"
                    onClick={() => onEdit(student)}
                    type="button"
                  >
                    Editar
                  </button>
                  <button
                    className="button button-small button-danger"
                    onClick={() => onDelete(student.id)}
                    type="button"
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StudentTable
