import { useState } from 'react'
import { Link, useLocation, Outlet } from 'react-router-dom'
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
  Box,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'

const DRAWER_WIDTH = 260

export default function Layout() {
  const { t, i18n } = useTranslation()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { user, logout } = useAuth()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const location = useLocation()

  const navItems = [
    { to: '/', label: t('nav.home'), icon: '🏠' },
    { to: '/pacientes', label: t('nav.patients'), icon: '👤' },
  ]

  const drawer = (
    <Box sx={{ pt: 2, minWidth: DRAWER_WIDTH }}>
      <Typography variant="h6" sx={{ px: 2, pb: 2, fontWeight: 700, color: 'primary.main' }}>
        {t('app.title')}
      </Typography>
      <List>
        {navItems.map(({ to, label, icon }) => (
          <ListItem key={to} disablePadding>
            <ListItemButton
              component={Link}
              to={to}
              selected={location.pathname === to}
              onClick={() => isMobile && setDrawerOpen(false)}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>{icon}</ListItemIcon>
              <ListItemText primary={label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  )

  return (
    <>
      <AppBar position="sticky" color="primary" elevation={0}>
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setDrawerOpen(true)}
            sx={{ mr: 2, display: { md: 'none' } }}
            aria-label={t('nav.menu')}
          >
            ☰
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            {t('app.title')}
          </Typography>
          <Button
            color="inherit"
            size="small"
            onClick={() => i18n.changeLanguage(i18n.language === 'es' ? 'en' : 'es')}
            sx={{ mr: 1 }}
          >
            {i18n.language === 'es' ? 'EN' : 'ES'}
          </Button>
          {user && (
            <Typography variant="body2" sx={{ mr: 1 }}>{user.username}</Typography>
          )}
          <Button color="inherit" onClick={() => logout()} size="small">
            {t('nav.logout')}
          </Button>
        </Toolbar>
      </AppBar>
      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        open={isMobile ? drawerOpen : true}
        onClose={() => setDrawerOpen(false)}
        sx={{
          display: { xs: 'block', md: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: DRAWER_WIDTH,
            mt: { md: 7 },
            height: { md: 'calc(100% - 56px)' },
            borderRight: '1px solid',
            borderColor: 'divider',
          },
        }}
      >
        {drawer}
      </Drawer>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 2,
          ml: { md: `${DRAWER_WIDTH}px` },
          mt: 7,
        }}
      >
        <Outlet />
      </Box>
    </>
  )
}
