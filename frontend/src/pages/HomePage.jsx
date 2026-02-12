import { Typography, Box, Paper } from '@mui/material'
import { useTranslation } from 'react-i18next'

export default function HomePage() {
  const { t } = useTranslation()
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight={600}>
        {t('home.welcome')}
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography color="text.secondary">
          {t('home.intro')}
        </Typography>
      </Paper>
    </Box>
  )
}
