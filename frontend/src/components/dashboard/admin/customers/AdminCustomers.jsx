
import { useEffect, useState } from 'react'
import { apiRequest } from '../../../../services/api/api'
import AdminLayout from '../layout/AdminLayout'

function AdminCustomers() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState(null)

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [verificationFilter, setVerificationFilter] = useState('ALL')

  // Fetch Customers from Backend
  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await apiRequest(
          '/auth/admin/customers/',
          { method: 'GET' },
          true
        )

        setCustomers(response.data || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCustomers()
  }, [])

  // Search and Filter Customers
  const filteredCustomers = customers.filter((customer) => {
    const search = searchTerm.toLowerCase()

    const fullName =
      `${customer.first_name || ''} ${customer.last_name || ''}`.toLowerCase()

    const matchesSearch =
      (customer.username || '').toLowerCase().includes(search) ||
      fullName.includes(search) ||
      (customer.email || '').toLowerCase().includes(search)

    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'ACTIVE' && customer.is_active) ||
      (statusFilter === 'INACTIVE' && !customer.is_active)

    const matchesVerification =
      verificationFilter === 'ALL' ||
      (verificationFilter === 'VERIFIED' && customer.is_email_verified) ||
      (verificationFilter === 'UNVERIFIED' && !customer.is_email_verified)

    return matchesSearch && matchesStatus && matchesVerification
  })

  // Customer Statistics
  const totalCustomers = customers.length

  const activeCustomers = customers.filter(
    (customer) => customer.is_active
  ).length

  const inactiveCustomers = customers.filter(
    (customer) => !customer.is_active
  ).length

  const verifiedCustomers = customers.filter(
    (customer) => customer.is_email_verified
  ).length

  return (
    <AdminLayout>
      <div className="space-y-8">

        {/* Page Heading */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            Customer Management
          </h2>

          <p className="mt-2 text-sm text-[#91A8C5]">
            View and monitor all registered customer accounts.
          </p>
        </div>

        {/* Loading Message */}
        {loading && (
          <p className="text-[#4B9DFF]">
            Loading customers...
          </p>
        )}

        {/* Error Message */}
        {error && (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            {/* Customer Statistics */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

              <div className="rounded-2xl border border-[#243A5C] bg-gradient-to-br from-[#14243A] to-[#0C1729] p-6 shadow-lg transition hover:border-[#4B9DFF]/50">
                <p className="text-sm font-medium text-[#91A8C5]">
                  Total Customers
                </p>
                <h3 className="mt-3 text-3xl font-bold text-white">
                  {totalCustomers}
                </h3>
                <p className="mt-2 text-xs text-[#C1D2E8]">
                  All registered customers
                </p>
              </div>

              <div className="rounded-2xl border border-[#243A5C] bg-gradient-to-br from-[#14243A] to-[#0C1729] p-6 shadow-lg transition hover:border-[#4B9DFF]/50">
                <p className="text-sm font-medium text-[#91A8C5]">
                  Active Customers
                </p>
                <h3 className="mt-3 text-3xl font-bold text-[#9CCBFF]">
                  {activeCustomers}
                </h3>
                <p className="mt-2 text-xs text-[#C1D2E8]">
                  Active accounts
                </p>
              </div>

              <div className="rounded-2xl border border-[#243A5C] bg-gradient-to-br from-[#14243A] to-[#0C1729] p-6 shadow-lg transition hover:border-[#4B9DFF]/50">
                <p className="text-sm font-medium text-[#91A8C5]">
                  Inactive Customers
                </p>
                <h3 className="mt-3 text-3xl font-bold text-white">
                  {inactiveCustomers}
                </h3>
                <p className="mt-2 text-xs text-[#C1D2E8]">
                  Inactive accounts
                </p>
              </div>

              <div className="rounded-2xl border border-[#243A5C] bg-gradient-to-br from-[#14243A] to-[#0C1729] p-6 shadow-lg transition hover:border-[#4B9DFF]/50">
                <p className="text-sm font-medium text-[#91A8C5]">
                  Verified Customers
                </p>
                <h3 className="mt-3 text-3xl font-bold text-[#4B9DFF]">
                  {verifiedCustomers}
                </h3>
                <p className="mt-2 text-xs text-[#C1D2E8]">
                  Email verified accounts
                </p>
              </div>

            </div>

            {/* Search and Filters */}
            <div className="rounded-2xl border border-[#243A5C] bg-[#0F1C31] p-5">

              <div className="mb-5">
                <h3 className="text-lg font-semibold text-white">
                  Search & Filters
                </h3>
                <p className="mt-1 text-sm text-[#91A8C5]">
                  Find customers by name, username, email or account status.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search name, username or email..."
                  className="rounded-xl border border-[#243A5C] bg-[#070F1D] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#91A8C5] focus:border-[#4B9DFF]"
                />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-[#243A5C] bg-[#070F1D] px-4 py-3 text-sm text-white outline-none focus:border-[#4B9DFF]"
                >
                  <option value="ALL">All Account Statuses</option>
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </select>

                <select
                  value={verificationFilter}
                  onChange={(e) => setVerificationFilter(e.target.value)}
                  className="rounded-xl border border-[#243A5C] bg-[#070F1D] px-4 py-3 text-sm text-white outline-none focus:border-[#4B9DFF]"
                >
                  <option value="ALL">All Verification Statuses</option>
                  <option value="VERIFIED">Verified</option>
                  <option value="UNVERIFIED">Not Verified</option>
                </select>

              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[#C1D2E8]">
                  Showing {filteredCustomers.length} of {totalCustomers} customers
                </p>

                <button
                  onClick={() => {
                    setSearchTerm('')
                    setStatusFilter('ALL')
                    setVerificationFilter('ALL')
                  }}
                  className="rounded-lg border border-[#243A5C] px-4 py-2 text-sm text-[#4B9DFF] transition hover:bg-[#14243A]"
                >
                  Clear Filters
                </button>
              </div>

            </div>

            {/* Customer Records Table */}
            <div className="overflow-hidden rounded-2xl border border-[#243A5C] bg-[#0F1C31]">

              <div className="border-b border-[#243A5C] p-5">
                <h3 className="text-lg font-semibold text-white">
                  All Registered Customers
                </h3>
                <p className="mt-1 text-sm text-[#91A8C5]">
                  View customer account information and registration details.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[950px] text-left">

                  <thead className="bg-[#14243A]">
                    <tr className="text-xs uppercase tracking-wider text-[#91A8C5]">
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-5 py-4">Email</th>
                      <th className="px-5 py-4">Phone</th>
                      <th className="px-5 py-4">Account Status</th>
                      <th className="px-5 py-4">Email Verification</th>
                      <th className="px-5 py-4">Joined Date</th>
                      <th className="px-5 py-4">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#243A5C]">

                    {filteredCustomers.length > 0 ? (
                      filteredCustomers.map((customer) => (
                        <tr
                          key={customer.id}
                          className="transition-colors hover:bg-[#14243A]/70"
                        >
                          <td className="px-5 py-4">
                            <p className="font-semibold text-white">
                              {`${customer.first_name || ''} ${customer.last_name || ''}`.trim() || customer.username}
                            </p>
                            <p className="mt-1 text-xs text-[#91A8C5]">
                              @{customer.username}
                            </p>
                          </td>

                          <td className="px-5 py-4 text-sm text-[#C1D2E8]">
                            {customer.email}
                          </td>

                          <td className="px-5 py-4 text-sm text-[#C1D2E8]">
                            {customer.phone_number || 'N/A'}
                          </td>

                          <td className="px-5 py-4">
                            <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
                              customer.is_active
                                ? 'border-[#4B9DFF]/40 bg-[#4B9DFF]/10 text-[#9CCBFF]'
                                : 'border-red-500/30 bg-red-500/10 text-red-400'
                            }`}>
                              {customer.is_active ? 'Active' : 'Inactive'}
                            </span>
                          </td>

                          <td className="px-5 py-4">
                            <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
                              customer.is_email_verified
                                ? 'border-[#4B9DFF]/40 bg-[#4B9DFF]/10 text-[#9CCBFF]'
                                : 'border-[#91A8C5]/40 bg-[#91A8C5]/10 text-[#C1D2E8]'
                            }`}>
                              {customer.is_email_verified ? 'Verified' : 'Not Verified'}
                            </span>
                          </td>

                          <td className="px-5 py-4 text-sm text-[#C1D2E8]">
                            {customer.date_joined
                              ? new Date(customer.date_joined).toLocaleDateString()
                              : 'N/A'}
                          </td>

                          <td className="px-5 py-4">
                            <button
                              type="button"
                              onClick={() => setSelectedCustomer(customer)}
                              className="rounded-lg border border-[#4B9DFF]/40 bg-[#4B9DFF]/10 px-4 py-2 text-sm font-medium text-[#9CCBFF] transition hover:bg-[#4B9DFF]/20"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="7"
                          className="px-5 py-12 text-center text-sm text-[#91A8C5]"
                        >
                          No customers found. Try changing your search or filters.
                        </td>
                      </tr>
                    )}

                  </tbody>
                </table>
              </div>
            </div>

          </>
        )}

      </div>

      {/* Customer Details Popup */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#4B9DFF]/30 bg-[#0F1C31] shadow-2xl shadow-black/50">

            <div className="flex items-center justify-between border-b border-[#243A5C] p-6">
              <div>
                <h2 className="text-xl font-semibold text-[#9CCBFF]">
                  Customer Details
                </h2>
                <p className="mt-1 text-sm text-[#91A8C5]">
                  Complete information about this customer account.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                className="rounded-lg border border-[#243A5C] px-3 py-2 text-[#C1D2E8] transition hover:border-[#4B9DFF]/50 hover:text-[#9CCBFF]"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2">

              <div>
                <p className="text-xs text-[#91A8C5]">Customer ID</p>
                <p className="mt-1 font-semibold text-white">
                  {selectedCustomer.id}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#91A8C5]">Username</p>
                <p className="mt-1 font-semibold text-white">
                  {selectedCustomer.username}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#91A8C5]">Full Name</p>
                <p className="mt-1 text-white">
                  {`${selectedCustomer.first_name || ''} ${selectedCustomer.last_name || ''}`.trim() || 'N/A'}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#91A8C5]">Email</p>
                <p className="mt-1 break-all text-white">
                  {selectedCustomer.email}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#91A8C5]">Phone Number</p>
                <p className="mt-1 text-white">
                  {selectedCustomer.phone_number || 'N/A'}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#91A8C5]">Role</p>
                <p className="mt-1 text-white">
                  {selectedCustomer.role}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#91A8C5]">Account Status</p>
                <p className="mt-1 text-white">
                  {selectedCustomer.is_active ? 'Active' : 'Inactive'}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#91A8C5]">Email Verification</p>
                <p className="mt-1 text-white">
                  {selectedCustomer.is_email_verified ? 'Verified' : 'Not Verified'}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#91A8C5]">Date Joined</p>
                <p className="mt-1 text-white">
                  {selectedCustomer.date_joined
                    ? new Date(selectedCustomer.date_joined).toLocaleString()
                    : 'N/A'}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#91A8C5]">Last Login</p>
                <p className="mt-1 text-white">
                  {selectedCustomer.last_login
                    ? new Date(selectedCustomer.last_login).toLocaleString()
                    : 'Never logged in'}
                </p>
              </div>

            </div>

            <div className="flex justify-end border-t border-[#243A5C] p-5">
              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                className="rounded-lg bg-gradient-to-r from-[#4B9DFF] to-[#1C6FE8] px-5 py-2.5 text-sm font-semibold text-[#050B16] transition hover:brightness-110"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </AdminLayout>
  )
}

export default AdminCustomers
