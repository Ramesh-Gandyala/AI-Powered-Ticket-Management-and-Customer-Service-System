
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import PublicLayout from './layouts/public/PublicLayout'
import Home from './pages/public/Home'
import AuthPage from './pages/auth/AuthPage'

// Protected Route
import ProtectedRoute from './routes/guards/ProtectedRoute'

// Dashboard Pages
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminTickets from './components/dashboard/admin/tickets/AdminTickets'
import AgentDashboard from './pages/agent/AgentDashboard'
import CustomerDashboard from './pages/customer/CustomerDashboard'
import AdminCustomers from './components/dashboard/admin/customers/AdminCustomers'
import AdminAgents from './components/dashboard/admin/agents/AdminAgents'
import AdminFAQs from './components/dashboard/admin/faqs/AdminFAQs'

// Agent Components
import AgentLayout from './components/dashboard/agent/layout/AgentLayout'
import AgentMyTickets from './components/dashboard/agent/tickets/AgentMyTickets'
import AgentTicketDetails from './components/dashboard/agent/tickets/AgentTicketDetails'
import AgentPendingQueries from './components/dashboard/agent/queries/AgentPendingQueries'
import AgentFAQs from './components/dashboard/agent/faqs/AgentFAQs'

// Customer Components
import CustomerLayout from './components/dashboard/customer/layout/CustomerLayout'
import CustomerMyQueries from './components/dashboard/customer/queries/CustomerMyQueries'
import CustomerMyTickets from './components/dashboard/customer/tickets/CustomerMyTickets'
import CustomerRaiseQuery from './components/dashboard/customer/queries/CustomerRaiseQuery'
import CustomerFAQs from './components/dashboard/customer/faqs/CustomerFAQs'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
        </Route>

        {/* Authentication Pages */}
        <Route
          path="/login"
          element={<AuthPage initialMode="login" />}
        />
        <Route
          path="/register"
          element={<AuthPage initialMode="signup" />}
        />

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

          <Route
            path="/admin/customers"
            element={<AdminCustomers />}
          />

          <Route 
            path="/admin/agents" 
            element={<AdminAgents />} 
          />

          <Route
            path="/admin/faqs"
            element={<AdminFAQs />}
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


          <Route
            path="/agent/queries"
            element={
              <AgentLayout>
                <AgentPendingQueries />
              </AgentLayout>
            }
          />

          <Route
            path="/agent/faqs"
            element={
              <AgentLayout>
                <AgentFAQs />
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

          <Route
            path="/customer/raise-query"
            element={
              <CustomerLayout>
                <CustomerRaiseQuery />
              </CustomerLayout>
            }
          />

          <Route
            path="/customer/faqs"
            element={
              <CustomerLayout>
                <CustomerFAQs />
              </CustomerLayout>
            }
          />

        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
