import { BrowserRouter, Routes, Route } from 'react-router-dom'

import PublicLayout from './layouts/public/PublicLayout'
import Home from './pages/public/Home'
import Login from './pages/auth/login'

// Protected Route
import ProtectedRoute from './routes/guards/ProtectedRoute'

// Dashboard Pages
import AdminDashboard from './pages/admin/AdminDashboard'
import AgentDashboard from './pages/agent/AgentDashboard'
import CustomerDashboard from './pages/customer/CustomerDashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
        </Route>

        {/* Authentication Pages */}
        <Route path="/login" element={<Login />} />

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />
        </Route>

        {/* Agent Routes */}
        <Route element={<ProtectedRoute allowedRoles={['AGENT']} />}>
          <Route
            path="/agent/dashboard"
            element={<AgentDashboard />}
          />
        </Route>

        {/* Customer Routes */}
        <Route element={<ProtectedRoute allowedRoles={['CUSTOMER']} />}>
          <Route
            path="/customer/dashboard"
            element={<CustomerDashboard />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App