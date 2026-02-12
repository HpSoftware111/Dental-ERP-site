/**
 * PatientContext - M2
 * Global state: selected patient, recent list cache, loading/error for use across components.
 */
import { createContext, useContext, useState, useCallback } from 'react'

const PatientContext = createContext(null)

const RECENT_CACHE_MAX = 20

export function PatientProvider({ children }) {
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [recentPatients, setRecentPatients] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const clearError = useCallback(() => setError(null), [])

  const cacheRecent = useCallback((list) => {
    if (Array.isArray(list) && list.length) {
      setRecentPatients((prev) => {
        const seen = new Set(prev.map((p) => p.id))
        const added = list.filter((p) => !seen.has(p.id))
        const next = [...added, ...prev].slice(0, RECENT_CACHE_MAX)
        return next
      })
    }
  }, [])

  const value = {
    selectedPatient,
    setSelectedPatient,
    recentPatients,
    setRecentPatients,
    cacheRecent,
    loading,
    setLoading,
    error,
    setError,
    clearError,
  }

  return (
    <PatientContext.Provider value={value}>
      {children}
    </PatientContext.Provider>
  )
}

export function usePatientContext() {
  const ctx = useContext(PatientContext)
  if (!ctx) throw new Error('usePatientContext must be used within PatientProvider')
  return ctx
}
