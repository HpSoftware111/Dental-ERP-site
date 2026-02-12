import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { usePatientContext } from '../../context/PatientContext'
import {
  Box,
  TextField,
  InputAdornment,
  Grid,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Skeleton,
  Alert,
} from '@mui/material'
import { fetchPatients } from '../../api/patients'
import PatientCard from './PatientCard'

const SkeletonCard = () => (
  <Grid item xs={12} sm={6} md={4}>
    <Skeleton variant="rounded" height={180} />
  </Grid>
)

export default function PatientList({ onNewVisit }) {
  const { t } = useTranslation()
  const { cacheRecent } = usePatientContext()
  const [data, setData] = useState({ results: [], count: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [q, setQ] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [page, setPage] = useState(1)
  const [ordering, setOrdering] = useState('-created_at')

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetchPatients({ page, q: q || undefined, ordering })
      const results = res.results || res
      setData({
        results,
        count: res.count ?? (Array.isArray(res) ? res.length : 0),
        next: res.next,
        previous: res.previous,
      })
      cacheRecent(results)
    } catch (e) {
      setError(e.message || t('patients.loadError'))
      setData({ results: [], count: 0 })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [page, q, ordering])

  const handleSearch = (e) => {
    e.preventDefault()
    setQ(searchInput.trim())
    setPage(1)
  }

  return (
    <Box>
      <Box component="form" onSubmit={handleSearch} sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3 }}>
        <TextField
          placeholder={t('patients.searchPlaceholder')}
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          size="small"
          sx={{ minWidth: 260 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">🔍</InputAdornment>
            ),
          }}
        />
        <Button type="submit" variant="contained">
          {t('patients.search')}
        </Button>
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>{t('patients.sortBy')}</InputLabel>
          <Select
            value={ordering}
            label={t('patients.sortBy')}
            onChange={(e) => setOrdering(e.target.value)}
          >
            <MenuItem value="-created_at">{t('patients.sortNewest')}</MenuItem>
            <MenuItem value="created_at">{t('patients.sortOldest')}</MenuItem>
            <MenuItem value="first_name">{t('patients.sortNameAZ')}</MenuItem>
            <MenuItem value="-first_name">{t('patients.sortNameZA')}</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Grid container spacing={2}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </Grid>
      ) : data.results.length === 0 ? (
        <Typography color="text.secondary">{t('patients.empty')}</Typography>
      ) : (
        <Grid container spacing={2}>
          {data.results.map((patient) => (
            <Grid item xs={12} sm={6} md={4} key={patient.id}>
              <PatientCard patient={patient} onNewVisit={onNewVisit} />
            </Grid>
          ))}
        </Grid>
      )}

      {data.next || data.previous ? (
        <Box sx={{ mt: 2, display: 'flex', gap: 1, justifyContent: 'center' }}>
          <Button disabled={!data.previous} onClick={() => setPage((p) => Math.max(1, p - 1))}>
            {t('patients.previous')}
          </Button>
          <Button disabled={!data.next} onClick={() => setPage((p) => p + 1)}>
            {t('patients.next')}
          </Button>
        </Box>
      ) : null}
    </Box>
  )
}
