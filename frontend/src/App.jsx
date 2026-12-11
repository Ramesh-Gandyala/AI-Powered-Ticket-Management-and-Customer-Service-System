
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import PublicLayout from './layouts/public/PublicLayout'
import Home from './pages/public/Home'
import Login from './pages/auth/login'

// Protected Route
import ProtectedRoute from './routes/guards/ProtectedRoute'

// Dashboard Pages
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminTickets from './components/dashboard/admin/tickets/AdminTickets'
import AgentDashboard from './pages/agent/AgentDashboard'
import CustomerDashboard from './pages/customer/CustomerDashboard'

// Agent Components
import AgentLayout from './components/dashboard/agent/layout/AgentLayout'
import AgentMyTickets from './components/dashboard/agent/tickets/AgentMyTickets'
import AgentTicketDetails from './components/dashboard/agent/tickets/AgentTicketDetails'

// Customer Components
import CustomerLayout from './components/dashboard/customer/layout/CustomerLayout'
import CustomerMyQueries from './components/dashboard/customer/queries/CustomerMyQueries'
import CustomerMyTickets from './components/dashboard/customer/tickets/CustomerMyTickets'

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

          <Route
            path="/admin/tickets"
            element={<AdminTickets />}
          />
        </Route>

        {/* Agent Routes */}
        <Route element={<ProtectedRoute allowedRoles={['AGENT']} />}>
          <Route
            path="/agent/dashboard"
            element={<AgentDashboard />}
          />

          <Route
            path="/agent/tickets"
            element={
              <AgentLayout>
                <AgentMyTickets />
              </AgentLayout>
            }
          />

          <Route
            path="/agent/tickets/:ticketId"
            element={
              <AgentLayout>
                <AgentTicketDetails />
              </AgentLayout>
            }
          />
        </Route>

        {/* Customer Routes */}
        <Route element={<ProtectedRoute allowedRoles={['CUSTOMER']} />}>
          <Route
            path="/customer/dashboard"
            element={<CustomerDashboard />}
          />

          <Route
            path="/customer/queries"
            element={
              <CustomerLayout>
                <CustomerMyQueries />
              </CustomerLayout>
            }
          />

          <Route
            path="/customer/tickets"
            element={
              <CustomerLayout>
                <CustomerMyTickets />
              </CustomerLayout>
            }
          />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
