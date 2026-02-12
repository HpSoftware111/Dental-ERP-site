import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { createPatient } from '../api/patients'
import PatientForm from '../components/patients/PatientForm'
import { Box, Typography } from '@mui/material'

export default function PatientNewPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [saveLoading, setSaveLoading] = useState(false)
  const [error, setError] = useState(null)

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
      const created = await createPatient(payload)
      navigate(`/pacientes/${created.id}`)
    } catch (e) {
      setError(e.body?.detail || e.message || t('patients.createError'))
    } finally {
      setSaveLoading(false)
    }
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>{t('patients.newPatientForm')}</Typography>
      <PatientForm
        onSubmit={handleSubmit}
        loading={saveLoading}
        error={error ? { message: error } : null}
        onCancel={() => navigate('/pacientes')}
      />
    </Box>
  )
}
