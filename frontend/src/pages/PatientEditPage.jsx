import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { fetchPatient, updatePatient } from '../api/patients'
import PatientForm from '../components/patients/PatientForm'
import { Box, Typography } from '@mui/material'

export default function PatientEditPage() {
  const { t } = useTranslation()
  const { id } = useParams()
  const navigate = useNavigate()
  const [patient, setPatient] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saveLoading, setSaveLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError(null)
    fetchPatient(id)
      .then(setPatient)
      .catch((e) => setError(e.message || t('patients.loadErrorShort')))
      .finally(() => setLoading(false))
  }, [id])

  const handleSubmit = async (data) => {
    setSaveLoading(true)
    setError(null)
    try {
      const payload = { ...data }
      if (payload.birth_date === '') payload.birth_date = null
      else if (typeof payload.birth_date === 'string' && payload.birth_date.includes('T')) {
        payload.birth_date = payload.birth_date.slice(0, 10)
      }
      if (payload.medical_history) {
        payload.medical_history = { ...payload.medical_history }
        if (payload.medical_history.last_medical_update === '') {
          payload.medical_history.last_medical_update = null
        } else if (typeof payload.medical_history.last_medical_update === 'string' && payload.medical_history.last_medical_update.includes('T')) {
          payload.medical_history.last_medical_update = payload.medical_history.last_medical_update.slice(0, 10)
        }
      }
      await updatePatient(id, payload)
      navigate(`/pacientes/${id}`)
    } catch (e) {
      setError(e.body?.detail || e.message || t('patients.saveError'))
    } finally {
      setSaveLoading(false)
    }
  }

  if (loading) return <Typography>{t('patients.loading')}</Typography>
  if (!patient) return <Typography color="error">{t('patients.patientNotFound')}</Typography>

  return (
    <Box>
      <Typography variant="h5" gutterBottom>{t('patients.editPatient')}</Typography>
      <PatientForm
        patient={patient}
        onSubmit={handleSubmit}
        loading={saveLoading}
        error={error ? { message: error } : null}
        onCancel={() => navigate(`/pacientes/${id}`)}
      />
    </Box>
  )
}
