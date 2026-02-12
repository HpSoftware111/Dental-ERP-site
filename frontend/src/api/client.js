/**
 * API client for Django backend.
 * Base URL is relative so Vite proxy forwards to port 8000.
 * Sends credentials (cookies) and CSRF token for session auth.
 */
const API_BASE = '/api'

function getCsrfToken() {
  const match = document.cookie.match(/csrftoken=([^;]+)/)
  return match ? match[1] : null
}

export async function apiRequest(path, options = {}) {
  const url = path.startsWith('http') ? path : `${API_BASE}${path}`
  const method = (options.method || 'GET').toUpperCase()
  const headers = {
    ...options.headers,
  }
  if (method !== 'GET' && method !== 'HEAD') {
    headers['Content-Type'] = headers['Content-Type'] ?? 'application/json'
    const csrf = getCsrfToken()
    if (csrf) headers['X-CSRFToken'] = csrf
  }
  const res = await fetch(url, {
    ...options,
    credentials: 'include',
    headers,
  })
  if (!res.ok) {
    const err = new Error(res.statusText || 'API Error')
    err.status = res.status
    try {
      err.body = await res.json()
    } catch {
      err.body = await res.text()
    }
    throw err
  }
  const contentType = res.headers.get('Content-Type')
  if (contentType && contentType.includes('application/json')) return res.json()
  return res.text()
}

export default { apiRequest }
