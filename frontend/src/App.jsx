import { useEffect, useState } from 'react'
import Login from './components/Login'
import StudentForm from './components/StudentForm'
import StudentTable from './components/StudentTable'
import {
  createStudent,
  deleteStudent,
  getApiErrorMessage,
  getStudents,
  updateStudent,
} from './services/api'
import './App.css'

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [students, setStudents] = useState([])
  const [studentToEdit, setStudentToEdit] = useState(null)
  const [isLoading, setIsLoading] = useState(() => Boolean(localStorage.getItem('token')))
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [authNotice, setAuthNotice] = useState('')

  useEffect(() => {
    if (!token) {
      return undefined
    }

    let isCurrent = true

    async function loadStudents() {
      try {
        const data = await getStudents()
        if (isCurrent) {
          setStudents(data)
        }
      } catch (requestError) {
        if (!isCurrent) {
          return
        }

        const status = requestError?.response?.status
        if (status === 401 || status === 403) {
          localStorage.removeItem('token')
          setToken(null)
          setStudentToEdit(null)
          setAuthNotice('Tu sesión venció o ya no es válida. Inicia sesión nuevamente.')
        } else {
          setError(getApiErrorMessage(requestError, 'No se pudo cargar la lista de estudiantes.'))
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false)
        }
      }
    }

    loadStudents()
    return () => {
      isCurrent = false
    }
  }, [token])

  function handleLogin(newToken) {
    localStorage.setItem('token', newToken)
    setToken(newToken)
    setIsLoading(true)
    setAuthNotice('')
    setError('')
  }

  function handleLogout() {
    localStorage.removeItem('token')
    setToken(null)
    setStudents([])
    setStudentToEdit(null)
    setNotice('')
    setError('')
    setAuthNotice('')
  }

  async function handleSaveStudent(studentData) {
    setError('')
    setNotice('')

    try {
      if (studentToEdit) {
        const savedStudent = await updateStudent(studentToEdit.id, studentData)
        setStudents((currentStudents) =>
          currentStudents.map((student) =>
            student.id === savedStudent.id ? savedStudent : student,
          ),
        )
        setNotice('Los datos del estudiante se actualizaron.')
      } else {
        const savedStudent = await createStudent(studentData)
        setStudents((currentStudents) => [...currentStudents, savedStudent])
        setNotice('El estudiante se registró correctamente.')
      }

      setStudentToEdit(null)
    } catch (requestError) {
      if ([401, 403].includes(requestError?.response?.status)) {
        handleLogout()
      }
      throw requestError
    }
  }

  async function handleDeleteStudent(studentId) {
    const student = students.find((item) => item.id === studentId)
    const studentName = student
      ? `${student.nombres} ${student.apellidos}`
      : `el estudiante ${studentId}`

    if (!window.confirm(`¿Confirmas que deseas eliminar a ${studentName}?`)) {
      return
    }

    setError('')
    setNotice('')

    try {
      await deleteStudent(studentId)
      setStudents((currentStudents) =>
        currentStudents.filter((item) => item.id !== studentId),
      )
      if (studentToEdit?.id === studentId) {
        setStudentToEdit(null)
      }
      setNotice('El estudiante se eliminó correctamente.')
    } catch (requestError) {
      if ([401, 403].includes(requestError?.response?.status)) {
        handleLogout()
        return
      }
      setError(getApiErrorMessage(requestError, 'No se pudo eliminar el estudiante.'))
    }
  }

  if (!token) {
    return <Login initialMessage={authNotice} onLogin={handleLogin} />
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Inicio - Gestión de estudiantes">
          <span className="brand-mark" aria-hidden="true">U</span>
          <span>
            <strong>Estudiantes</strong>
            <small>UNCP · Sistemas</small>
          </span>
        </a>
        <button className="button button-secondary logout-button" onClick={handleLogout} type="button">
          Cerrar sesión
        </button>
      </header>

      <main className="dashboard">
        <section className="page-heading">
          <div>
            <p className="eyebrow">PANEL DE ADMINISTRACIÓN</p>
            <h1>Gestión de estudiantes</h1>
            <p className="page-description">
              Registra, consulta y mantén actualizada la información académica.
            </p>
          </div>
          <span className="secure-badge">
            <span aria-hidden="true">●</span> Sesión protegida
          </span>
        </section>

        {notice && <p className="notice success" role="status">{notice}</p>}
        {error && <p className="notice error" role="alert">{error}</p>}

        <div className="dashboard-grid">
          <section className="panel form-panel" aria-labelledby="form-title">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">{studentToEdit ? 'ACTUALIZACIÓN' : 'NUEVO REGISTRO'}</p>
                <h2 id="form-title">
                  {studentToEdit ? 'Editar estudiante' : 'Registrar estudiante'}
                </h2>
              </div>
              <span className="panel-number" aria-hidden="true">01</span>
            </div>
            <StudentForm
              key={studentToEdit?.id ?? 'new'}
              onCancel={() => setStudentToEdit(null)}
              onSave={handleSaveStudent}
              student={studentToEdit}
            />
          </section>

          <section className="panel list-panel" aria-labelledby="list-title">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">DIRECTORIO ACADÉMICO</p>
                <h2 id="list-title">Estudiantes registrados</h2>
              </div>
              <span className="count-badge">{students.length}</span>
            </div>
            {isLoading ? (
              <div className="table-message" role="status">Cargando estudiantes...</div>
            ) : (
              <StudentTable
                onDelete={handleDeleteStudent}
                onEdit={(student) => {
                  setStudentToEdit(student)
                  setNotice('')
                  setError('')
                }}
                students={students}
              />
            )}
          </section>
        </div>

        <footer className="app-footer">
          Evaluación Final · Desarrollo de Aplicaciones Web
        </footer>
      </main>
    </div>
  )
}

export default App
