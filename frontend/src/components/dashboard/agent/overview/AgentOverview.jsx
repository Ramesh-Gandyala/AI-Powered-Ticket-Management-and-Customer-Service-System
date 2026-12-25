
import { useEffect, useState } from 'react'
import {
  Ticket,
  CircleDot,
  Clock,
  CheckCircle,
  Archive,
  RefreshCw,
  X,
} from 'lucide-react'

import { apiRequest } from '../../../../services/api/api'

function AgentOverview() {
  const [stats, setStats] = useState(null)
  const [tickets, setTickets] = useState([])
  const [selectedStatus, setSelectedStatus] = useState(null)

  const [loading, setLoading] = useState(true)
  const [ticketsLoading, setTicketsLoading] = useState(false)
  const [error, setError] = useState('')
  const [ticketsError, setTicketsError] = useState('')

  const [statsRetry, setStatsRetry] = useState(0)
  const [ticketsRetry, setTicketsRetry] = useState(0)

  // Fetch dashboard statistics
  useEffect(() => {
    let isMounted = true

    const loadStats = async () => {
      try {
        const response = await apiRequest(
          '/agent/overview-stats/',
          {},
          true
        )

        if (isMounted) {
          setStats(response.data)
          setError('')
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load dashboard statistics.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadStats()

    return () => {
      isMounted = false
    }
  }, [statsRetry])

  // Fetch assigned tickets
  useEffect(() => {
    let isMounted = true

    const loadTickets = async () => {
      try {
        const response = await apiRequest(
          '/agent/my-tickets/',
          {},
          true
        )

        if (isMounted) {
          setTickets(response.data || [])
          setTicketsError('')
        }
      } catch (err) {
        if (isMounted) {
          setTicketsError(err.message || 'Unable to load your tickets.')
        }
      } finally {
        if (isMounted) {
          setTicketsLoading(false)
        }
      }
    }

    loadTickets()

    return () => {
      isMounted = false
    }
  }, [ticketsRetry])

  const handleStatsRetry = () => {
    setLoading(true)
    setError('')
    setStatsRetry((previous) => previous + 1)
  }

  const handleTicketsRetry = () => {
    setTicketsLoading(true)
    setTicketsError('')
    setTicketsRetry((previous) => previous + 1)
  }

  const statCards = [
    {
      title: 'Total Assigned Tickets',
      value: stats?.total_tickets ?? 0,
      status: 'ALL',
      icon: Ticket,
    },
    {
      title: 'Open Tickets',
      value: stats?.open_tickets ?? 0,
      status: 'OPEN',
      icon: CircleDot,
    },
    {
      title: 'In Progress',
      value: stats?.in_progress_tickets ?? 0,
      status: 'IN_PROGRESS',
      icon: Clock,
    },
    {
      title: 'Resolved Tickets',
      value: stats?.resolved_tickets ?? 0,
      status: 'RESOLVED',
      icon: CheckCircle,
    },
    {
      title: 'Closed Tickets',
      value: stats?.closed_tickets ?? 0,
      status: 'CLOSED',
      icon: Archive,
    },
  ]

  const handleCardClick = (status) => {
    setSelectedStatus((current) =>
      current === status ? null : status
    )
  }

  const filteredTickets = tickets.filter((ticket) => {
    if (!selectedStatus || selectedStatus === 'ALL') {
      return true
    }

    return ticket.status === selectedStatus
  })

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div>
        <h1 className="text-3xl font-bold text-[#4B9DFF]">
          Agent Overview
        </h1>

        <p className="mt-2 text-sm text-[#C1D2E8]">
          Monitor your assigned tickets and support activities.
        </p>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center rounded-2xl border border-[#243A5C] bg-[#0F1C31] p-12">
          <RefreshCw size={22} className="animate-spin text-[#4B9DFF]" />
          <span className="ml-3 text-sm text-[#C1D2E8]">
            Loading dashboard statistics...
          </span>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-6">
          <p className="text-sm text-red-400">{error}</p>

          <button
            type="button"
            onClick={handleStatsRetry}
            className="mt-4 flex items-center gap-2 rounded-lg border border-[#4B9DFF]/40 px-4 py-2 text-sm font-medium text-[#9CCBFF] transition hover:bg-[#4B9DFF]/10"
          >
            <RefreshCw size={15} />
            Try Again
          </button>
        </div>
      )}

      {/* Statistics Cards */}
      {!loading && !error && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {statCards.map((card) => {
            const Icon = card.icon
            const isSelected = selectedStatus === card.status

            return (
              <button
                type="button"
                key={card.title}
                onClick={() => handleCardClick(card.status)}
                aria-pressed={isSelected}
                className={`group rounded-2xl border bg-gradient-to-br from-[#11203A] to-[#0A1424] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#4B9DFF]/50 hover:shadow-[0_8px_30px_rgba(75,157,255,0.08)] ${
                  isSelected
                    ? 'border-[#4B9DFF] shadow-[0_0_20px_rgba(75,157,255,0.12)]'
                    : 'border-[#243A5C]'
                }`}
              >
                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-sm font-medium text-[#C1D2E8]">
                      {card.title}
                    </p>

                    <h2 className="mt-4 text-3xl font-bold text-white">
                      {card.value}
                    </h2>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#4B9DFF]/30 bg-[#4B9DFF]/10 transition group-hover:bg-[#4B9DFF]/20">
                    <Icon size={23} className="text-[#4B9DFF]" />
                  </div>

                </div>

                <p className="mt-4 text-xs text-[#4B9DFF]">
                  {isSelected ? 'Selected — click to clear' : 'Click to view tickets'}
                </p>
              </button>
            )
          })}

        </div>
      )}

      {/* Selected Ticket List */}
      {!loading && !error && selectedStatus && (
        <div className="rounded-2xl border border-[#243A5C] bg-[#0F1C31] p-5 sm:p-6">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-white">
                {selectedStatus === 'ALL'
                  ? 'All Assigned Tickets'
                  : statCards.find(
                      (card) => card.status === selectedStatus
                    )?.title}
              </h2>

              <p className="mt-1 text-sm text-[#91A8C5]">
                {filteredTickets.length} ticket(s) found
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedStatus(null)}
              className="flex items-center gap-2 rounded-lg border border-[#243A5C] px-3 py-2 text-sm text-[#C1D2E8] transition hover:border-[#4B9DFF]/50 hover:text-[#9CCBFF]"
            >
              <X size={15} />
              Close
            </button>
          </div>

          {ticketsLoading && (
            <div className="flex items-center justify-center p-8 text-[#C1D2E8]">
              <RefreshCw size={19} className="mr-3 animate-spin text-[#4B9DFF]" />
              Loading tickets...
            </div>
          )}

          {!ticketsLoading && ticketsError && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4">
              <p className="text-sm text-red-400">{ticketsError}</p>

              <button
                type="button"
                onClick={handleTicketsRetry}
                className="mt-3 flex items-center gap-2 text-sm text-[#9CCBFF]"
              >
                <RefreshCw size={14} />
                Try Again
              </button>
            </div>
          )}

          {!ticketsLoading && !ticketsError && filteredTickets.length === 0 && (
            <p className="py-8 text-center text-sm text-[#91A8C5]">
              No tickets found for this selection.
            </p>
          )}

          {!ticketsLoading && !ticketsError && filteredTickets.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#243A5C] text-[#91A8C5]">
                    <th className="px-4 py-3">Ticket ID</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Created</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTickets.map((ticket) => (
                    <tr
                      key={ticket.id}
                      className="border-b border-[#243A5C]/70 transition hover:bg-[#14243A]"
                    >
                      <td className="px-4 py-4 font-medium text-[#9CCBFF]">
                        {ticket.ticket_id}
                      </td>

                      <td className="px-4 py-4 text-[#C1D2E8]">
                        {ticket.category}
                      </td>

                      <td className="px-4 py-4 text-[#C1D2E8]">
                        {ticket.customer_name || 'Not available'}
                      </td>

                      <td className="px-4 py-4">
                        <span className="rounded-full border border-[#4B9DFF]/20 bg-[#4B9DFF]/10 px-3 py-1 text-xs text-[#9CCBFF]">
                          {ticket.status.replace('_', ' ')}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-[#91A8C5]">
                        {ticket.created_at
                          ? new Date(ticket.created_at).toLocaleDateString()
                          : '—'}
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

export default AgentOverview
