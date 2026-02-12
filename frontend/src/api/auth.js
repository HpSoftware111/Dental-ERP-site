import { apiRequest } from './client'

export async function getCsrf() {
  return apiRequest('/auth/csrf/', { method: 'GET' })
}

export async function login(username, password) {
  return apiRequest('/auth/login/', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
}

export async function logout() {
  return apiRequest('/auth/logout/', { method: 'POST' })
}

export async function register(username, password, email = '') {
  return apiRequest('/auth/register/', {
    method: 'POST',
    body: JSON.stringify({ username, password, email }),
  })
}

export async function getMe() {
  return apiRequest('/auth/me/')
}
