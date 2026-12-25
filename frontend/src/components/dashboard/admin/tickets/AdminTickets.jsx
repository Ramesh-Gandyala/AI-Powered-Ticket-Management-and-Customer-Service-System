
import { useEffect, useState } from 'react'
import { apiRequest } from '../../../../services/api/api'
import AdminLayout from '../layout/AdminLayout'

const getCategoryName = (category) => {
  const categories = {
    TECH: 'Technical',
    BILL: 'Billing',
    ACC: 'Account',
    GEN: 'General',
  }

  return categories[category] || 'Unknown'
}

const getStatusStyle = (status) => {
  const styles = {
    OPEN: 'border-[#4B9DFF]/40 bg-[#4B9DFF]/10 text-[#9CCBFF]',
    IN_PROGRESS: 'border-[#C1D2E8]/40 bg-[#C1D2E8]/10 text-[#D0DFF0]',
    RESOLVED: 'border-[#4B9DFF]/40 bg-[#4B9DFF]/20 text-[#9CCBFF]',
    CLOSED: 'border-[#91A8C5]/40 bg-[#91A8C5]/10 text-[#C1D2E8]',
  }

  return styles[status] || 'border-[#243A5C] text-[#C1D2E8]'
}

function AdminTickets() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Selected Ticket for Details Popup
  const [selectedTicket, setSelectedTicket] = useState(null)
  


  // Search and Filter States
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [categoryFilter, setCategoryFilter] = useState('ALL')

  // Filter Tickets
  const filteredTickets = tickets.filter((ticket) => {
    const search = searchTerm.toLowerCase()

    const matchesSearch =
      (ticket.ticket_id || '').toLowerCase().includes(search) ||
      (ticket.customer_name || '').toLowerCase().includes(search)

    const matchesStatus =
      statusFilter === 'ALL' ||
      ticket.status === statusFilter

    const matchesCategory =
      categoryFilter === 'ALL' ||
      ticket.category === categoryFilter

    return matchesSearch && matchesStatus && matchesCategory
  })

  // Ticket Statistics
  const totalTickets = tickets.length

  const openTickets = tickets.filter(
    (ticket) => ticket.status === 'OPEN'
  ).length

  const inProgressTickets = tickets.filter(
    (ticket) => ticket.status === 'IN_PROGRESS'
  ).length

  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === 'RESOLVED'
  ).length

  // Fetch Tickets from Backend
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await apiRequest(
          '/all-tickets/',
          { method: 'GET' },
          true
        )

        setTickets(response.data || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchTickets()
  }, [])

  return (
    <AdminLayout>
      <div className="space-y-8">

        {/* Page Heading */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            Ticket Management
          </h2>

          <p className="mt-2 text-sm text-[#91A8C5]">
            Manage, monitor and track all customer support tickets.
          </p>
        </div>

        {/* Loading Message */}
        {loading && (
          <p className="text-[#4B9DFF]">
            Loading tickets...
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
            {/* Ticket Statistics */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

              {/* Total Tickets */}
              <div className="rounded-2xl border border-[#243A5C] bg-gradient-to-br from-[#14243A] to-[#0C1729] p-6 shadow-lg transition duration-300 hover:border-[#4B9DFF]/50">
                <p className="text-sm font-medium text-[#91A8C5]">
                  Total Tickets
                </p>
                <h3 className="mt-3 text-3xl font-bold text-white">
                  {totalTickets}
                </h3>
                <p className="mt-2 text-xs text-[#C1D2E8]">
                  All registered tickets
                </p>
              </div>

              {/* Open Tickets */}
              <div className="rounded-2xl border border-[#243A5C] bg-gradient-to-br from-[#14243A] to-[#0C1729] p-6 shadow-lg transition duration-300 hover:border-[#4B9DFF]/50">
                <p className="text-sm font-medium text-[#91A8C5]">
                  Open Tickets
                </p>
                <h3 className="mt-3 text-3xl font-bold text-[#9CCBFF]">
                  {openTickets}
                </h3>
                <p className="mt-2 text-xs text-[#C1D2E8]">
                  Awaiting action
                </p>
              </div>

              {/* In Progress Tickets */}
              <div className="rounded-2xl border border-[#243A5C] bg-gradient-to-br from-[#14243A] to-[#0C1729] p-6 shadow-lg transition duration-300 hover:border-[#4B9DFF]/50">
                <p className="text-sm font-medium text-[#91A8C5]">
                  In Progress
                </p>
                <h3 className="mt-3 text-3xl font-bold text-white">
                  {inProgressTickets}
                </h3>
                <p className="mt-2 text-xs text-[#C1D2E8]">
                  Currently being handled
                </p>
              </div>

              {/* Resolved Tickets */}
              <div className="rounded-2xl border border-[#243A5C] bg-gradient-to-br from-[#14243A] to-[#0C1729] p-6 shadow-lg transition duration-300 hover:border-[#4B9DFF]/50">
                <p className="text-sm font-medium text-[#91A8C5]">
                  Resolved Tickets
                </p>
                <h3 className="mt-3 text-3xl font-bold text-[#4B9DFF]">
                  {resolvedTickets}
                </h3>
                <p className="mt-2 text-xs text-[#C1D2E8]">
                  Successfully resolved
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
                  Find tickets using ticket ID, customer, status or category.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                {/* Search Input */}
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search ticket ID or customer..."
                  className="rounded-xl border border-[#243A5C] bg-[#070F1D] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#91A8C5] focus:border-[#4B9DFF]"
                />

                {/* Status Filter */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-[#243A5C] bg-[#070F1D] px-4 py-3 text-sm text-white outline-none focus:border-[#4B9DFF]"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="OPEN">Open</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="CLOSED">Closed</option>
                  <option value="RESOLVED">Resolved</option>
                </select>

                {/* Category Filter */}
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="rounded-xl border border-[#243A5C] bg-[#070F1D] px-4 py-3 text-sm text-white outline-none focus:border-[#4B9DFF]"
                >
                  <option value="ALL">All Categories</option>
                  <option value="TECH">Technical Issues</option>
                  <option value="BILL">Billing Issues</option>
                  <option value="ACC">Account Issues</option>
                  <option value="GEN">General Enquiries</option>
                </select>

              </div>

              {/* Clear Filters and Result Count */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

                <p className="text-sm text-[#C1D2E8]">
                  Showing {filteredTickets.length} of {totalTickets} tickets
                </p>

                <button
                  onClick={() => {
                    setSearchTerm('')
                    setStatusFilter('ALL')
                    setCategoryFilter('ALL')
                  }}
                  className="rounded-lg border border-[#243A5C] px-4 py-2 text-sm text-[#4B9DFF] transition hover:bg-[#14243A]"
                >
                  Clear Filters
                </button>

              </div>


            {/* Ticket Records Table */}
            <div className="overflow-hidden rounded-2xl border border-[#243A5C] bg-[#0F1C31]">

              {/* Table Heading */}
              <div className="border-b border-[#243A5C] p-5">
                <h3 className="text-lg font-semibold text-white">
                  All Support Tickets
                </h3>
                <p className="mt-1 text-sm text-[#91A8C5]">
                  View and monitor customer support tickets.
                </p>
              </div>

              {/* Table Content */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1000px] text-left">

                  <thead className="bg-[#14243A]">
                    <tr className="text-xs uppercase tracking-wider text-[#91A8C5]">
                      <th className="px-5 py-4">Ticket ID</th>
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-5 py-4">Category</th>
                      <th className="px-5 py-4">Assigned Agent</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Created Date</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-[#C1D2E8]">Action</th>  
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#243A5C]">

                    {filteredTickets.length > 0 ? (
                      filteredTickets.map((ticket) => (
                        <tr
                          key={ticket.id}
                          className="transition-colors hover:bg-[#14243A]/70"
                        >

                          {/* Ticket ID */}
                          <td className="px-5 py-4">
                            <span className="font-semibold text-[#9CCBFF]">
                              {ticket.ticket_id}
                            </span>
                          </td>

                          {/* Customer */}
                          <td className="px-5 py-4 text-sm text-white">
                            {ticket.customer_name || 'Unknown Customer'}
                          </td>

                          {/* Category */}
                          <td className="px-5 py-4 text-sm text-[#C1D2E8]">
                            {getCategoryName(ticket.category)}
                          </td>

                          {/* Assigned Agent */}
                          <td className="px-5 py-4 text-sm text-[#C1D2E8]">
                            {ticket.assigned_agent_name || 'Unassigned'}
                          </td>

                          {/* Status */}
                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getStatusStyle(ticket.status)}`}
                            >
                              {ticket.status?.replace('_', ' ')}
                            </span>
                          </td>

                          {/* Created Date */}
                          <td className="px-5 py-4 text-sm text-[#C1D2E8]">
                            {ticket.created_at
                              ? new Date(ticket.created_at).toLocaleDateString()
                              : 'N/A'}
                          </td>

                          <td className="px-6 py-4">
                            <button
                              type="button"
                              onClick={() => setSelectedTicket(ticket)}
                              className="rounded-lg border border-[#4B9DFF]/40 bg-[#4B9DFF]/10 px-4 py-2 text-sm font-medium text-[#9CCBFF] transition-all duration-300 hover:bg-[#4B9DFF]/20"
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
                          No tickets found. Try changing your search or filters.
                        </td>
                      </tr>
                    )}

                  </tbody>
                </table>
              </div>
            </div>


            </div>
          </>
        )}

      </div>

      {selectedTicket && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
        <div className="w-full max-w-2xl rounded-2xl border border-[#4B9DFF]/30 bg-[#0F1C31] shadow-2xl shadow-black/50">

          {/* Modal Header */}
          <div className="flex items-center justify-between border-b border-[#243A5C] p-6">
            <div>
              <h2 className="text-xl font-semibold text-[#9CCBFF]">
                Ticket Details
              </h2>
              <p className="mt-1 text-sm text-[#91A8C5]">
                Complete information about this ticket
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedTicket(null)}
              className="rounded-lg border border-[#243A5C] px-3 py-2 text-[#C1D2E8] transition hover:border-[#4B9DFF]/50 hover:text-[#9CCBFF]"
            >
              ✕
            </button>
          </div>

          {/* Modal Content */}
          <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2">

            <div>
              <p className="text-xs text-[#91A8C5]">Ticket ID</p>
              <p className="mt-1 font-semibold text-white">
                {selectedTicket.ticket_id}
              </p>
            </div>

            <div>
              <p className="text-xs text-[#91A8C5]">Customer</p>
              <p className="mt-1 font-semibold text-white">
                {selectedTicket.customer_name || 'Unknown Customer'}
              </p>
            </div>

            <div>
              <p className="text-xs text-[#91A8C5]">Customer ID</p>
              <p className="mt-1 text-white">
                {selectedTicket.customer ?? 'N/A'}
              </p>
            </div>

            <div>
              <p className="text-xs text-[#91A8C5]">Category</p>
              <p className="mt-1 text-white">
                {getCategoryName(selectedTicket.category)}
              </p>
            </div>

            <div>
              <p className="text-xs text-[#91A8C5]">Assigned Agent</p>
              <p className="mt-1 text-white">
                {selectedTicket.assigned_agent_name || 'Unassigned'}
              </p>
            </div>

            <div>
              <p className="text-xs text-[#91A8C5]">Current Status</p>
              <span
                className={`mt-2 inline-block rounded-full border px-3 py-1 text-xs font-medium ${getStatusStyle(selectedTicket.status)}`}
              >
                {selectedTicket.status?.replace('_', ' ')}
              </span>
            </div>

            <div>
              <p className="text-xs text-[#91A8C5]">Created Date</p>
              <p className="mt-1 text-white">
                {selectedTicket.created_at
                  ? new Date(selectedTicket.created_at).toLocaleString()
                  : 'N/A'}
              </p>
            </div>

            <div>
              <p className="text-xs text-[#91A8C5]">Last Updated</p>
              <p className="mt-1 text-white">
                {selectedTicket.updated_at
                  ? new Date(selectedTicket.updated_at).toLocaleString()
                  : 'N/A'}
              </p>
            </div>

            <div className="sm:col-span-2">
              <p className="text-xs text-[#91A8C5]">Query Reference</p>
              <p className="mt-1 text-white">
                #{selectedTicket.query ?? 'N/A'}
              </p>
              <p className="mt-1 text-xs text-[#91A8C5]">
                This is the query reference ID, not the original query text.
              </p>
            </div>

          </div>

          {/* Modal Footer */}
          <div className="flex justify-end border-t border-[#243A5C] p-5">
            <button
              type="button"
              onClick={() => setSelectedTicket(null)}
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

export default AdminTickets
