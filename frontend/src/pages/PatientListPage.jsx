import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Box, Typography, Button } from '@mui/material'
import PatientList from '../components/patients/PatientList'

export default function PatientListPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const handleNewVisit = (patient) => {
    navigate(`/visitas/nueva?patient=${patient.id}`)
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 2 }}>
        <Typography variant="h4" fontWeight={600}>
          {t('patients.title')}
        </Typography>
        <Button variant="contained" onClick={() => navigate('/pacientes/nuevo')}>
          {t('patients.newPatient')}
        </Button>
      </Box>
      <PatientList onNewVisit={handleNewVisit} />
    </Box>
  )
}
