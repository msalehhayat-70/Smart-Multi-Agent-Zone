import { Navigate, Route, Routes } from 'react-router-dom'
import AuthPage from './components/AuthPage'
import Workspace from './components/Workspace'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'

export default function App() {
  return <AuthProvider><Routes>
    <Route path="/" element={<Navigate to="/workspace" replace />} />
    <Route path="/login" element={<AuthPage mode="login" />} />
    <Route path="/signup" element={<AuthPage mode="signup" />} />
    <Route path="/workspace" element={<ProtectedRoute><Workspace /></ProtectedRoute>} />
    <Route path="*" element={<Navigate to="/workspace" replace />} />
  </Routes></AuthProvider>
}
