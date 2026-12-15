import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8081',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export async function registerUser(credentials) {
  const response = await api.post('/register', credentials)
  return response.data
}

export async function loginUser(credentials) {
  const response = await api.post('/login', credentials)
  return response.data
}

export async function getStudents() {
  const response = await api.get('/students')
  return response.data
}

export async function createStudent(student) {
  const response = await api.post('/students', student)
  return response.data
}

export async function updateStudent(id, student) {
  const response = await api.put(`/students/${id}`, student)
  return response.data
}

export async function deleteStudent(id) {
  await api.delete(`/students/${id}`)
}

export function getApiErrorMessage(error, fallback) {
  const responseData = error?.response?.data

  if (responseData && typeof responseData === 'object') {
    if (typeof responseData.error === 'string') {
      return responseData.error
    }

    if (typeof responseData.message === 'string') {
      return responseData.message
    }
  }

  if (error?.request && !error.response) {
    return 'No se pudo conectar con el servidor. Verifica que el backend esté ejecutándose.'
  }

  return fallback
}
