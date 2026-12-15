import { useState } from 'react'
import { getApiErrorMessage } from '../services/api'

const EMPTY_STUDENT = {
  codigo: '',
  dni: '',
  nombres: '',
  apellidos: '',
  correo: '',
  carreraProfesional: '',
}

function StudentForm({ student, onSave, onCancel }) {
  const [form, setForm] = useState(() => student ? { ...student } : { ...EMPTY_STUDENT })
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const isEditing = Boolean(student)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSaving(true)

    try {
      await onSave(form)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'No se pudo guardar el estudiante.'))
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form className="form-stack student-form" onSubmit={handleSubmit}>
      {error && <p className="notice error" role="alert">{error}</p>}
      <label className="field">
        <span>Código</span>
        <input
          autoComplete="off"
          name="codigo"
          onChange={handleChange}
          required
          value={form.codigo}
        />
      </label>
      <label className="field">
        <span>DNI</span>
        <input
          autoComplete="off"
          inputMode="numeric"
          maxLength="8"
          minLength="8"
          name="dni"
          onChange={handleChange}
          pattern="[0-9]{8}"
          required
          value={form.dni}
        />
      </label>
      <label className="field">
        <span>Nombres</span>
        <input
          autoComplete="given-name"
          name="nombres"
          onChange={handleChange}
          required
          value={form.nombres}
        />
      </label>
      <label className="field">
        <span>Apellidos</span>
        <input
          autoComplete="family-name"
          name="apellidos"
          onChange={handleChange}
          required
          value={form.apellidos}
        />
      </label>
      <label className="field">
        <span>Correo electrónico</span>
        <input
          autoComplete="email"
          name="correo"
          onChange={handleChange}
          required
          type="email"
          value={form.correo}
        />
      </label>
      <label className="field">
        <span>Carrera profesional</span>
        <input
          name="carreraProfesional"
          onChange={handleChange}
          required
          value={form.carreraProfesional}
        />
      </label>
      <div className="form-actions">
        <button className="button button-primary" disabled={isSaving}>
          {isSaving ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Registrar estudiante'}
        </button>
        {isEditing && (
          <button
            className="button button-secondary"
            disabled={isSaving}
            onClick={onCancel}
            type="button"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default StudentForm
