
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  RefreshCw,
  User,
  Mail,
  Calendar,
  Tag,
  Clock,
  FileText,
} from 'lucide-react'

import { apiRequest } from '../../../../services/api/api'

// Reusable ticket detail item
function DetailItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg border border-[#D4AF5A]/20 bg-[#D4AF5A]/10 p-2">
        <Icon size={17} className="text-[#D4AF5A]" />
      </div>

      <div>
        <p className="text-xs text-[#858995]">{label}</p>
        <p className="mt-1 text-sm font-medium text-white">
          {value || 'N/A'}
        </p>
      </div>
    </div>
  )
}

function AgentTicketDetails() {
  const { ticketId } = useParams()
  const navigate = useNavigate()

  const [ticket, setTicket] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  // Load ticket details
  useEffect(() => {
    let isMounted = true

    const loadTicketDetails = async () => {
      try {
        const response = await apiRequest(
          `/agent/my-tickets/${ticketId}/`,
          {},
          true
        )

        if (!isMounted) return

        setTicket(response.data)
        setError('')
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load ticket details.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadTicketDetails()

    return () => {
      isMounted = false
    }
  }, [ticketId, retryCount])

  // Retry loading ticket details
  const handleRetry = () => {
    setLoading(true)
    setError('')
    setRetryCount((previous) => previous + 1)
  }

  const getStatusStyle = (status) => {
    const styles = {
      OPEN: 'border-yellow-500/30 bg-yellow-500/10 text-yellow-400',
      IN_PROGRESS: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
      RESOLVED: 'border-green-500/30 bg-green-500/10 text-green-400',
      CLOSED: 'border-gray-500/30 bg-gray-500/10 text-gray-400',
    }

    return styles[status] || 'border-[#D4AF5A]/30 bg-[#D4AF5A]/10 text-[#E8CC83]'
  }

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <button
          onClick={() => navigate('/agent/tickets')}
          className="mb-5 flex items-center gap-2 text-sm text-[#B8BAC3] transition hover:text-[#E8CC83]"
        >
          <ArrowLeft size={17} />
          Back to My Tickets
        </button>

        <h1 className="text-3xl font-bold text-[#D4AF5A]">
          Ticket Details
        </h1>

        <p className="mt-2 text-sm text-[#B8BAC3]">
          View complete information about this assigned ticket.
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center rounded-2xl border border-[#30333C] bg-[#14161C] p-12">
          <RefreshCw size={22} className="animate-spin text-[#D4AF5A]" />
          <span className="ml-3 text-sm text-[#B8BAC3]">
            Loading ticket details...
          </span>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-6">
          <p className="text-sm text-red-400">{error}</p>

          <button
            onClick={handleRetry}
            className="mt-4 flex items-center gap-2 rounded-lg border border-[#D4AF5A]/40 px-4 py-2 text-sm text-[#E8CC83] transition hover:bg-[#D4AF5A]/10"
          >
            <RefreshCw size={15} />
            Try Again
          </button>
        </div>
      )}

      {/* Ticket Information */}
      {!loading && !error && ticket && (
        <>
          <div className="rounded-2xl border border-[#30333C] bg-gradient-to-br from-[#181A21] to-[#101116] p-6">

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

              <div>
                <p className="text-sm text-[#858995]">Ticket ID</p>

                <h2 className="mt-2 text-2xl font-bold text-[#E8CC83]">
                  {ticket.ticket_id}
                </h2>
              </div>

              <span className={`w-fit rounded-full border px-4 py-2 text-xs font-semibold ${getStatusStyle(ticket.status)}`}>
                {(ticket.status || '').replace('_', ' ')}
              </span>

            </div>

            <div className="mt-8 grid grid-cols-1 gap-7 border-t border-[#30333C] pt-7 sm:grid-cols-2 lg:grid-cols-3">

              <DetailItem
                icon={Tag}
                label="Category"
                value={ticket.category}
              />

              <DetailItem
                icon={User}
                label="Customer Name"
                value={ticket.customer?.name}
              />

              <DetailItem
                icon={Mail}
                label="Customer Email"
                value={ticket.customer?.email}
              />

              <DetailItem
                icon={User}
                label="Assigned Agent"
                value={ticket.assigned_agent?.name}
              />

              <DetailItem
                icon={Calendar}
                label="Created At"
                value={ticket.created_at
                  ? new Date(ticket.created_at).toLocaleString()
                  : 'N/A'}
              />

              <DetailItem
                icon={Clock}
                label="Last Updated"
                value={ticket.updated_at
                  ? new Date(ticket.updated_at).toLocaleString()
                  : 'N/A'}
              />

            </div>
          </div>

          {/* Customer Query */}
          <div className="rounded-2xl border border-[#30333C] bg-[#14161C] p-6">

            <div className="flex items-center gap-3">
              <FileText size={21} className="text-[#D4AF5A]" />

              <h2 className="text-lg font-semibold text-white">
                Customer Query
              </h2>
            </div>

            <div className="mt-5 rounded-xl border border-[#30333C] bg-[#0B0C10] p-5">
              <p className="whitespace-pre-wrap text-sm leading-7 text-[#B8BAC3]">
                {ticket.query || 'No query information available.'}
              </p>
            </div>

          </div>
        </>
      )}

    </div>
  )
}

export default AgentTicketDetails
