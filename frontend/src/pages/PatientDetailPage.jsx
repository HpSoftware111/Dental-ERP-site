import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Box,
  Typography,
  Button,
  Paper,
  Skeleton,
  Alert,
  Grid,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import { fetchPatient } from '../api/patients'

export default function PatientDetailPage() {
  const { t } = useTranslation()
  const { id } = useParams()
  const navigate = useNavigate()
  const [patient, setPatient] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    if (!id) return
    setLoading(true)
    setError(null)
    fetchPatient(id)
      .then((data) => {
        if (!cancelled) setPatient(data)
      })
      .catch((e) => {
        if (!cancelled) setError(e.message || t('patients.loadErrorShort'))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [id])

  if (loading) {
    return (
      <Box>
        <Skeleton height={40} width={200} />
        <Skeleton variant="rectangular" height={200} sx={{ mt: 2 }} />
      </Box>
    )
  }

  if (error || !patient) {
    return (
      <Alert severity="error" action={<Button onClick={() => navigate('/pacientes')}>{t('patients.back')}</Button>}>
        {error || t('patients.patientNotFound')}
      </Alert>
    )
  }

  const fullName = [patient.first_name, patient.last_name].filter(Boolean).join(' ')
  const mh = patient.medical_history

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 2 }}>
        <Typography variant="h4" fontWeight={600}>
          {patient.patient_id} — {fullName}
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" onClick={() => navigate(`/pacientes/${id}/editar`)}>
            {t('patients.edit')}
          </Button>
          <Button variant="contained" onClick={() => navigate(`/visitas/nueva?patient=${id}`)}>
            {t('patients.newVisit')}
          </Button>
        </Box>
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>{t('patients.personalData')}</Typography>
            <Typography><strong>{t('patients.name')}:</strong> {fullName}</Typography>
            {patient.birth_date && <Typography><strong>{t('patients.birthDateShort')}:</strong> {patient.birth_date}</Typography>}
            {patient.gender && <Typography><strong>{t('patients.gender')}:</strong> {patient.gender === 'M' ? t('patients.male') : patient.gender === 'F' ? t('patients.female') : t('patients.other')}</Typography>}
            {patient.id_document && <Typography><strong>{t('patients.idDocument')}:</strong> {patient.id_document}</Typography>}
            {patient.phone && <Typography><strong>{t('patients.phone')}:</strong> {patient.phone}</Typography>}
            {patient.email && <Typography><strong>{t('patients.email')}:</strong> {patient.email}</Typography>}
            {patient.address && <Typography><strong>{t('patients.address')}:</strong> {patient.address}</Typography>}
            {patient.notes && <Typography><strong>{t('patients.notes')}:</strong> {patient.notes}</Typography>}
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>{t('patients.medicalHistory')}</Typography>
            {mh && (mh.allergies || mh.current_medications || mh.chronic_conditions || mh.blood_type) ? (
              <>
                {mh.allergies && <Typography><strong>{t('patients.allergies')}:</strong> {mh.allergies}</Typography>}
                {mh.current_medications && <Typography><strong>{t('patients.medications')}:</strong> {mh.current_medications}</Typography>}
                {mh.chronic_conditions && <Typography><strong>{t('patients.chronic')}:</strong> {mh.chronic_conditions}</Typography>}
                {mh.blood_type && <Typography><strong>{t('patients.bloodType')}:</strong> {mh.blood_type}</Typography>}
                {mh.blood_pressure && <Typography><strong>{t('patients.pressure')}:</strong> {mh.blood_pressure}</Typography>}
              </>
            ) : (
              <Typography color="text.secondary">{t('patients.noMedicalHistory')}</Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
