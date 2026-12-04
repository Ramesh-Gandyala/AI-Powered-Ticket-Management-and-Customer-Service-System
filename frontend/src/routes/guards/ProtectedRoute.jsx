import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext/AuthContext'

function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, user } = useAuth()

  // Check whether the user is logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // Check whether the user's role is permitted
  if (!allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />
  }

  // Allow authorized users to access the requested page
  return <Outlet />
}

export default ProtectedRoute