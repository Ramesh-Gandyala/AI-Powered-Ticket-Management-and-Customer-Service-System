
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, RefreshCw, Ticket } from 'lucide-react'

import { apiRequest } from '../../../../services/api/api'

function AgentMyTickets() {
  const navigate = useNavigate()

  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [categoryFilter, setCategoryFilter] = useState('ALL')
  const [retryCount, setRetryCount] = useState(0)

  // Load assigned tickets
  useEffect(() => {
    let isMounted = true

    const loadTickets = async () => {
      try {
        const response = await apiRequest(
          '/agent/my-tickets/',
          {},
          true
        )

        if (!isMounted) return

        setTickets(response.data || [])
        setError('')
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load your assigned tickets.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadTickets()

    return () => {
      isMounted = false
    }
  }, [retryCount])

  // Refresh tickets
  const handleRefresh = () => {
    setLoading(true)
    setError('')
    setRetryCount((previous) => previous + 1)
  }

  // Search and filter tickets
  const filteredTickets = tickets.filter((ticket) => {
    const search = searchTerm.toLowerCase()

    const matchesSearch =
      ticket.ticket_id?.toLowerCase().includes(search) ||
      ticket.status?.toLowerCase().includes(search) ||
      ticket.category?.toLowerCase().includes(search) ||
      ticket.customer_name?.toLowerCase().includes(search)

    const matchesStatus =
      statusFilter === 'ALL' || ticket.status === statusFilter

    const matchesCategory =
      categoryFilter === 'ALL' || ticket.category === categoryFilter

    return matchesSearch && matchesStatus && matchesCategory
  })

  return (
    <div className="space-y-8">

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#4B9DFF]">
            My Assigned Tickets
          </h1>
          <p className="mt-2 text-sm text-[#C1D2E8]">
            View and manage tickets assigned to you.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border border-[#4B9DFF]/40 px-4 py-2 text-sm text-[#9CCBFF] transition hover:bg-[#4B9DFF]/10 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      <div className="rounded-2xl border border-[#243A5C] bg-[#0F1C31] p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <p className="text-sm text-[#C1D2E8]">
              Total Assigned Tickets
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white">
              {tickets.length}
            </h2>
          </div>

          <div className="flex w-full flex-col gap-3 sm:max-w-2xl sm:flex-row">

            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#91A8C5]"
              />
              <input
                type="text"
                placeholder="Search tickets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-[#243A5C] bg-[#070F1D] py-3 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-[#91A8C5] focus:border-[#4B9DFF]/60"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-[#243A5C] bg-[#070F1D] px-3 py-3 text-sm text-white outline-none focus:border-[#4B9DFF]/60"
            >
              <option value="ALL">All Statuses</option>
              <option value="OPEN">Open</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="RESOLVED">Resolved</option>
              <option value="CLOSED">Closed</option>
            </select>

            {/* Category Filter */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-[#243A5C] bg-[#070F1D] px-3 py-3 text-sm text-white outline-none focus:border-[#4B9DFF]/60"
            >
              <option value="ALL">All Categories</option>
              <option value="TECH">Technical</option>
              <option value="BILL">Billing</option>
              <option value="ACC">Account</option>
              <option value="GEN">General</option>
            </select>

          </div>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center rounded-2xl border border-[#243A5C] bg-[#0F1C31] p-12">
          <RefreshCw size={22} className="animate-spin text-[#4B9DFF]" />
          <span className="ml-3 text-sm text-[#C1D2E8]">
            Loading assigned tickets...
          </span>
        </div>
      )}

      {!loading && error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-6">
          <p className="text-sm text-red-400">{error}</p>
          <button
            onClick={handleRefresh}
            className="mt-4 flex items-center gap-2 rounded-lg border border-[#4B9DFF]/40 px-4 py-2 text-sm text-[#9CCBFF] hover:bg-[#4B9DFF]/10"
          >
            <RefreshCw size={15} />
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="overflow-hidden rounded-2xl border border-[#243A5C] bg-[#0F1C31]">

          <div className="border-b border-[#243A5C] px-6 py-5">
            <h2 className="text-lg font-semibold text-white">
              Assigned Tickets
            </h2>
          </div>

          {filteredTickets.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <Ticket size={38} className="text-[#91A8C5]" />
              <p className="mt-4 text-base font-medium text-white">
                No tickets found
              </p>
              <p className="mt-2 text-sm text-[#91A8C5]">
                {tickets.length === 0
                  ? 'You currently have no tickets assigned to you.'
                  : 'Try searching with a different keyword.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="border-b border-[#243A5C] bg-[#14243A]">
                  <tr className="text-xs uppercase tracking-wider text-[#91A8C5]">
                    <th className="px-6 py-4">Ticket ID</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Created At</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#243A5C]">
                  {filteredTickets.map((ticket) => (
                    <tr
                      key={ticket.id}
                      className="transition hover:bg-[#14243A]/70"
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-[#9CCBFF]">
                        {ticket.ticket_id}
                      </td>

                      <td className="px-6 py-4 text-sm text-white">
                        {ticket.customer_name || 'N/A'}
                      </td>

                      <td className="px-6 py-4 text-sm text-[#C1D2E8]">
                        {ticket.category || 'N/A'}
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-full border border-[#4B9DFF]/30 bg-[#4B9DFF]/10 px-3 py-1 text-xs font-medium text-[#9CCBFF]">
                          {(ticket.status || '').replace('_', ' ')}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-[#C1D2E8]">
                        {ticket.created_at
                          ? new Date(ticket.created_at).toLocaleDateString()
                          : 'N/A'}
                      </td>

                      <td className="px-6 py-4">
                        <button
                          onClick={() => navigate(`/agent/tickets/${ticket.ticket_id}`)}
                          className="rounded-lg border border-[#4B9DFF]/40 px-4 py-2 text-xs font-medium text-[#9CCBFF] transition hover:bg-[#4B9DFF]/10"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      )}

    </div>
  )
}

export default AgentMyTickets
