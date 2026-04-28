import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './components/Toast';
import { ProtectedRoute } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import DevLogin from './pages/DevLogin';
import PublicPortal from './pages/PublicPortal';
import AdminDashboard from './pages/AdminDashboard';
import HospitalAdmin from './pages/HospitalAdmin';
import HospitalOps from './pages/HospitalOps';
import PatientPortal from './pages/PatientPortal';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/public" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dev-login" element={<DevLogin />} />
            <Route path="/public" element={<PublicPortal />} />
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['super_admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="/hospital-admin" element={
              <ProtectedRoute allowedRoles={['hospital_admin']}>
                <HospitalAdmin />
              </ProtectedRoute>
            } />
            <Route path="/hospital-ops" element={
              <ProtectedRoute allowedRoles={['hospital_ops']}>
                <HospitalOps />
              </ProtectedRoute>
            } />
            <Route path="/patient" element={
              <ProtectedRoute allowedRoles={['patient']}>
                <PatientPortal />
              </ProtectedRoute>
            } />
            <Route path="*" element={<Navigate to="/public" replace />} />
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
