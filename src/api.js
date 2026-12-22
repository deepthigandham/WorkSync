import axios from 'axios'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 12000
})

export const employeeApi = {
  all: () => api.get('/employees'),
  one: (id) => api.get(`/employees/${id}`),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  remove: (id) => api.delete(`/employees/${id}`),
  dashboard: () => api.get('/employees/workload-dashboard'),
  reports: () => api.get('/employees/workload-report'),
  workload: (id) => api.get(`/employees/${id}/workload`),
  workloadStatus: (id) => api.get(`/employees/${id}/workload-status`)
}

export const taskApi = {
  all: () => api.get('/tasks'),
  one: (id) => api.get(`/tasks/${id}`),
  create: (data) => api.post('/tasks', data),
  update: (id, data) => api.put(`/tasks/${id}`, data),
  remove: (id) => api.delete(`/tasks/${id}`),
  byEmployee: (id) => api.get(`/tasks/employee/${id}`),
  updateStatus: (id, status) => api.put(`/tasks/${id}/status`, null, { params: { status } }),
  autoAssign: () => api.post('/tasks/auto-assign'),
  redistribute: (id) => api.put(`/tasks/${id}/redistribute`),
  overdue: () => api.get('/tasks/overdue')
}

export default api