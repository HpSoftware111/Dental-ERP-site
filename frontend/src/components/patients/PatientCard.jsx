import { Card, CardContent, CardActions, Typography, Button, Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function PatientCard({ patient, onNewVisit }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const fullName = [patient.first_name, patient.last_name].filter(Boolean).join(' ')

  return (
    <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="overline" color="primary" fontWeight={600}>
          {patient.patient_id}
        </Typography>
        <Typography variant="h6" component="div" gutterBottom>
          {fullName || '—'}
        </Typography>
        {patient.phone && (
          <Typography variant="body2" color="text.secondary">
            📞 {patient.phone}
          </Typography>
        )}
        {patient.email && (
          <Typography variant="body2" color="text.secondary">
            ✉ {patient.email}
          </Typography>
        )}
      </CardContent>
      <CardActions sx={{ justifyContent: 'flex-end', flexWrap: 'wrap', gap: 0.5 }}>
        <Button size="small" onClick={() => navigate(`/pacientes/${patient.id}`)}>
          {t('patients.view')}
        </Button>
        <Button size="small" onClick={() => navigate(`/pacientes/${patient.id}/editar`)}>
          {t('patients.edit')}
        </Button>
        {onNewVisit && (
          <Button size="small" color="primary" onClick={() => onNewVisit(patient)}>
            {t('patients.newVisit')}
          </Button>
        )}
      </CardActions>
    </Card>
  )
}
