export function getErrorMessage(error) {
  const data = error?.response?.data
  if (typeof data === 'string') return data
  if (data?.message) return data.message
  if (data?.error) return data.error
  if (data && typeof data === 'object') {
    const values = Object.values(data).filter(v => typeof v === 'string')
    if (values.length) return values.join(', ')
  }
  if (error?.code === 'ECONNABORTED') return 'The backend took too long to respond.'
  if (!error?.response) return 'Cannot reach backend. Check that Spring Boot is running on port 8080 and CORS is enabled.'
  return `Request failed (${error.response.status}). Check the backend response.`
}

export function asArray(data) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.content)) return data.content
  if (Array.isArray(data?.data)) return data.data
  return []
}

export function formatDate(value) {
  if (!value) return '—'
  const date = new Date(`${value}`.length === 10 ? `${value}T00:00:00` : value)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function statusClass(value = '') {
  return value.toLowerCase().replaceAll('_', '-').replaceAll(' ', '-')
}