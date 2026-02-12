import { apiRequest } from './client'

export function fetchPatients(params = {}) {
  const sp = new URLSearchParams()
  if (params.page) sp.set('page', params.page)
  if (params.q) sp.set('q', params.q)
  if (params.ordering) sp.set('ordering', params.ordering)
  const query = sp.toString()
  return apiRequest(`/patients/${query ? `?${query}` : ''}`)
}

export function fetchPatient(id) {
  return apiRequest(`/patients/${id}/`)
}

export function createPatient(data) {
  return apiRequest('/patients/', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function updatePatient(id, data) {
  return apiRequest(`/patients/${id}/`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function deletePatient(id) {
  return apiRequest(`/patients/${id}/`, {
    method: 'DELETE',
  })
}

export function searchPatients(q) {
  return apiRequest(`/patients/?q=${encodeURIComponent(q)}`)
}
