import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useTranslation } from 'react-i18next'
import {
  Box,
  Button,
  Grid,
  TextField,
  MenuItem,
  Typography,
  Paper,
  Alert,
} from '@mui/material'

const defaultValues = {
  first_name: '',
  last_name: '',
  birth_date: '',
  gender: '',
  id_document: '',
  phone: '',
  email: '',
  address: '',
  notes: '',
  medical_history: {
    allergies: '',
    current_medications: '',
    chronic_conditions: '',
    blood_type: '',
    blood_pressure: '',
    last_medical_update: '',
    notes: '',
  },
}

export default function PatientForm({ patient, onSubmit, loading, error, onCancel }) {
  const { t } = useTranslation()
  const schema = useMemo(
    () => {
      const emptyDate = yup.date().nullable().transform((val, orig) => (orig === '' || orig == null ? null : val))
      return yup.object({
        first_name: yup.string().required(t('validation.firstNameRequired')).max(100),
        last_name: yup.string().required(t('validation.lastNameRequired')).max(100),
        birth_date: emptyDate,
        gender: yup.string().oneOf(['M', 'F', 'O', ''], '').nullable(),
        id_document: yup.string().max(50),
        phone: yup.string().max(30),
        email: yup.string().nullable().transform((v) => (v === '' ? null : v)).email(t('validation.invalidEmail')).max(254),
        address: yup.string(),
        notes: yup.string(),
        medical_history: yup
          .object({
            allergies: yup.string(),
            current_medications: yup.string(),
            chronic_conditions: yup.string(),
            blood_type: yup.string().max(10),
            blood_pressure: yup.string().max(20),
            last_medical_update: emptyDate,
            notes: yup.string(),
          })
          .nullable(),
      })
    },
    [t]
  )
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: patient
      ? {
          ...patient,
          birth_date: patient.birth_date || '',
          medical_history: patient.medical_history
            ? { ...patient.medical_history, last_medical_update: patient.medical_history.last_medical_update || '' }
            : defaultValues.medical_history,
        }
      : defaultValues,
  })

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        {patient ? t('patients.editPatient') : t('patients.newPatientForm')}
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error.message || t('patients.saveError')}
        </Alert>
      )}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label={t('patients.firstName')}
              fullWidth
              {...register('first_name')}
              error={!!errors.first_name}
              helperText={errors.first_name?.message}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label={t('patients.lastName')}
              fullWidth
              {...register('last_name')}
              error={!!errors.last_name}
              helperText={errors.last_name?.message}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label={t('patients.birthDate')}
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              {...register('birth_date')}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label={t('patients.gender')}
              select
              fullWidth
              {...register('gender')}
            >
              <MenuItem value="">—</MenuItem>
              <MenuItem value="M">{t('patients.male')}</MenuItem>
              <MenuItem value="F">{t('patients.female')}</MenuItem>
              <MenuItem value="O">{t('patients.other')}</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label={t('patients.idDocument')} fullWidth {...register('id_document')} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label={t('patients.phone')} fullWidth {...register('phone')} />
          </Grid>
          <Grid item xs={12}>
            <TextField label={t('patients.email')} type="email" fullWidth {...register('email')} error={!!errors.email} helperText={errors.email?.message} />
          </Grid>
          <Grid item xs={12}>
            <TextField label={t('patients.address')} fullWidth multiline rows={2} {...register('address')} />
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 1, mb: 0.5 }}>
              {t('patients.medicalHistory')}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <TextField label={t('patients.allergies')} fullWidth multiline rows={2} {...register('medical_history.allergies')} />
          </Grid>
          <Grid item xs={12}>
            <TextField label={t('patients.currentMedications')} fullWidth multiline rows={2} {...register('medical_history.current_medications')} />
          </Grid>
          <Grid item xs={12}>
            <TextField label={t('patients.chronicConditions')} fullWidth multiline rows={2} {...register('medical_history.chronic_conditions')} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label={t('patients.bloodType')} fullWidth {...register('medical_history.blood_type')} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label={t('patients.bloodPressure')} fullWidth {...register('medical_history.blood_pressure')} />
          </Grid>
          <Grid item xs={12}>
            <TextField label={t('patients.notes')} fullWidth multiline rows={2} {...register('notes')} />
          </Grid>
        </Grid>
        <Box sx={{ mt: 3, display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
          {onCancel && (
            <Button type="button" onClick={onCancel} disabled={loading}>
              {t('patients.cancel')}
            </Button>
          )}
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? t('patients.saving') : patient ? t('patients.save') : t('patients.create')}
          </Button>
        </Box>
      </form>
    </Paper>
  )
}
