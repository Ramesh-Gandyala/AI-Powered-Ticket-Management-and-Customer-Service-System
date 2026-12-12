
import { useEffect, useState } from 'react'
import { Ticket, RefreshCw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { apiRequest } from '../../../../services/api/api'

function CustomerMyTickets() {
  const navigate = useNavigate()

  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  // Fetch customer tickets
  useEffect(() => {
    let isMounted = true

    const loadTickets = async () => {
      try {
        const response = await apiRequest('/my-tickets/', {}, true)

        if (!isMounted) return

        setTickets(response.data || [])
        setError('')
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load your tickets.')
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

  const formatDate = (date) => {
    if (!date) return 'N/A'

    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'OPEN':
        return 'border-blue-500/30 bg-blue-500/10 text-blue-400'
      case 'IN_PROGRESS':
        return 'border-amber-500/30 bg-amber-500/10 text-amber-400'
      case 'RESOLVED':
      case 'CLOSED':
        return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
      default:
        return 'border-[#858995]/30 bg-[#858995]/10 text-[#B8BAC3]'
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="text-center">
          <RefreshCw
            size={28}
            className="mx-auto animate-spin text-[#D4AF5A]"
          />
          <p className="mt-3 text-sm text-[#B8BAC3]">
            Loading your tickets...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-500/20 bg-[#111319] p-8 text-center">
        <p className="text-red-400">{error}</p>

        <button
          type="button"
          onClick={handleRefresh}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#D4AF5A] px-5 py-2.5 text-sm font-semibold text-black hover:bg-[#E8CC83]"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            My Tickets
          </h1>
          <p className="mt-2 text-sm text-[#858995]">
            View and track your support tickets.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-[#30333C] bg-[#14161C] px-4 py-2.5 text-sm text-[#B8BAC3] transition hover:border-[#D4AF5A]/50 hover:text-[#D4AF5A]"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Ticket Count */}
      <div className="rounded-2xl border border-[#30333C] bg-[#111319] p-5">
        <p className="text-sm text-[#858995]">Total Support Tickets</p>
        <p className="mt-2 text-3xl font-bold text-[#D4AF5A]">
          {tickets.length}
        </p>
      </div>

      {/* Ticket List */}
      {tickets.length === 0 ? (
        <div className="rounded-2xl border border-[#30333C] bg-[#111319] px-5 py-12 text-center">
          <Ticket size={36} className="mx-auto text-[#858995]" />

          <h2 className="mt-4 text-lg font-semibold text-white">
            No Tickets Found
          </h2>

          <p className="mt-2 text-sm text-[#858995]">
            You don't have any support tickets yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              className="rounded-2xl border border-[#30333C] bg-[#111319] p-5 transition hover:border-[#D4AF5A]/30 sm:p-6"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs text-[#858995]">Ticket ID</p>

                  <h2 className="mt-1 text-lg font-semibold text-[#E8CC83]">
                    {ticket.ticket_id}
                  </h2>

                  <p className="mt-2 text-sm text-[#B8BAC3]">
                    Category: {ticket.category || 'General'}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-3 sm:items-end">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${getStatusStyle(ticket.status)}`}
                  >
                    {(ticket.status || 'UNKNOWN').replace('_', ' ')}
                  </span>

                  <p className="text-xs text-[#858995]">
                    Created: {formatDate(ticket.created_at)}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-[#30333C] pt-4">
                <button
                  type="button"
                  onClick={() =>
                    navigate(`/customer/tickets/${ticket.ticket_id}`)
                  }
                  className="rounded-lg border border-[#D4AF5A]/30 bg-[#D4AF5A]/10 px-4 py-2 text-sm font-medium text-[#E8CC83] transition hover:bg-[#D4AF5A]/20"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CustomerMyTickets
