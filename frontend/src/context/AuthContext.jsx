import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getCsrf, login as apiLogin, register as apiRegister, logout as apiLogout, getMe } from '../api/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const checkAuth = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      await getCsrf()
      const data = await getMe()
      setUser(data.user)
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  const login = useCallback(async (username, password) => {
    setError(null)
    try {
      await getCsrf()
      const data = await apiLogin(username, password)
      setUser(data.user)
      return { ok: true }
    } catch (e) {
      const message = e.body?.detail || e.message || 'Error al iniciar sesión'
      setError(message)
      return { ok: false, error: message }
    }
  }, [])

    const register = useCallback(async (username, password, email = '') => {
    setError(null)
    try {
      await getCsrf()
      const data = await apiRegister(username, password, email)
      setUser(data.user)
      return { ok: true }
    } catch (e) {
      const message = e.body?.detail || e.message || 'Error al registrarse'
      setError(message)
      return { ok: false, error: message }
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await apiLogout()
    } finally {
      setUser(null)
    }
  }, [])

  const value = {
    user,
    loading,
    error,
    setError,
    login,
    register,
    logout,
    checkAuth,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
