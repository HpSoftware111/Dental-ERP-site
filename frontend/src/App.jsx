import { Routes, Route, Navigate } from 'react-router-dom'
import { Box } from '@mui/material'
import { AuthProvider } from './context/AuthContext'
import { PatientProvider } from './context/PatientContext'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import HomePage from './pages/HomePage'
import PatientListPage from './pages/PatientListPage'
import PatientDetailPage from './pages/PatientDetailPage'
import PatientEditPage from './pages/PatientEditPage'
import PatientNewPage from './pages/PatientNewPage'

function App() {
  return (
    <AuthProvider>
      <PatientProvider>
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route element={<ProtectedRoute />}>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/pacientes" element={<PatientListPage />} />
                <Route path="/pacientes/nuevo" element={<PatientNewPage />} />
                <Route path="/pacientes/:id" element={<PatientDetailPage />} />
                <Route path="/pacientes/:id/editar" element={<PatientEditPage />} />
                {/* M3: Visit routes */}
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Box>
      </PatientProvider>
    </AuthProvider>
  )
}

export default App
