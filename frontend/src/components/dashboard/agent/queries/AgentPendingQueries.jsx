
import { useEffect, useState } from 'react'
import {
  MessageSquare,
  RefreshCw,
  Eye,
  Ticket,
  X,
  UserRound,
  Calendar,
  Mail,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
} from 'lucide-react'

import { apiRequest } from '../../../../services/api/api'

function AgentPendingQueries() {
  const [queries, setQueries] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')

  const [selectedQuery, setSelectedQuery] = useState(null)
  const [creatingTicket, setCreatingTicket] = useState(false)
  const [ticketResult, setTicketResult] = useState(null)
  const [actionError, setActionError] = useState('')

  const [retryCount, setRetryCount] = useState(0)

  // Fetch pending queries
  useEffect(() => {
    let isMounted = true

    const loadQueries = async () => {
      try {
        const response = await apiRequest(
          '/pending-queries/',
          {},
          true
        )

        if (isMounted) {
          setQueries(response.data || [])
          setError('')
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load pending queries.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
          setRefreshing(false)
        }
      }
    }

    loadQueries()

    return () => {
      isMounted = false
    }
  }, [retryCount])

  const handleRefresh = () => {
    setRefreshing(true)
    setError('')
    setRetryCount((previous) => previous + 1)
  }

  const handleRetry = () => {
    setLoading(true)
    setError('')
    setRetryCount((previous) => previous + 1)
  }

  const handleCreateTicket = async () => {
    if (!selectedQuery) return

    try {
      setCreatingTicket(true)
      setActionError('')
      setTicketResult(null)

      const response = await apiRequest(
        '/create-ticket/',
        {
          method: 'POST',
          body: JSON.stringify({
            query_id: selectedQuery.id,
          }),
        },
        true
      )

      setTicketResult({
        ticketId: response.data.ticket_id,
        category: selectedQuery.category,
      })

      setQueries((previous) =>
        previous.filter((query) => query.id !== selectedQuery.id)
      )

      setSelectedQuery(null)
    } catch (err) {
      setActionError(err.message || 'Unable to create ticket.')
    } finally {
      setCreatingTicket(false)
    }
  }

  const formatDate = (date) => {
    if (!date) return 'Not available'

    return new Date(date).toLocaleString()
  }

  return (
    <div className="min-h-screen bg-[#090A0D] p-6 text-white md:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#E8CC83]">
            Pending Queries
          </h1>
          <p className="mt-2 text-sm text-[#858995]">
            Review customer queries and convert them into tickets.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing || loading}
          className="flex items-center gap-2 rounded-xl border border-[#D4AF5A]/30 bg-[#D4AF5A]/10 px-4 py-2.5 text-sm text-[#E8CC83] transition hover:bg-[#D4AF5A]/20 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={refreshing ? 'animate-spin' : ''}
          />
          Refresh
        </button>
      </div>

      {/* Ticket Creation Success */}
      {ticketResult && (
        <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/10 p-5">
          <div className="flex items-center gap-3">
            <CheckCircle className="text-green-400" size={22} />
            <div>
              <h2 className="font-semibold text-green-300">
                Ticket Created Successfully
              </h2>
              <p className="mt-1 text-sm text-[#B8BAC3]">
                Ticket ID:{' '}
                <span className="font-semibold text-white">
                  {ticketResult.ticketId}
                </span>
              </p>
              <p className="mt-1 text-sm text-[#B8BAC3]">
                Category:{' '}
                <span className="text-[#E8CC83]">
                  {ticketResult.category}
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4">
          <div className="flex items-center gap-3 text-red-400">
            <AlertCircle size={19} />
            <p className="text-sm">{error}</p>
          </div>
          <button
            type="button"
            onClick={handleRetry}
            className="mt-3 text-sm text-[#E8CC83] hover:underline"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="flex items-center justify-center rounded-2xl border border-[#30333C] bg-[#111319] py-20">
          <LoaderCircle className="mr-3 animate-spin text-[#D4AF5A]" />
          <span className="text-[#B8BAC3]">
            Loading pending queries...
          </span>
        </div>
      ) : !error && queries.length === 0 ? (
        <div className="rounded-2xl border border-[#30333C] bg-[#111319] py-20 text-center">
          <MessageSquare
            size={42}
            className="mx-auto mb-4 text-[#858995]"
          />
          <h2 className="text-lg font-semibold text-white">
            No Pending Queries
          </h2>
          <p className="mt-2 text-sm text-[#858995]">
            New customer queries will appear here.
          </p>
        </div>
      ) : (
        !error && (
          <div className="overflow-hidden rounded-2xl border border-[#30333C] bg-[#111319]">
            <div className="border-b border-[#30333C] px-5 py-4">
              <h2 className="font-semibold text-white">
                Customer Queries
                <span className="ml-2 rounded-full bg-[#D4AF5A]/10 px-2.5 py-1 text-xs text-[#E8CC83]">
                  {queries.length}
                </span>
              </h2>
            </div>

            <div className="divide-y divide-[#30333C]">
              {queries.map((query) => (
                <div
                  key={query.id}
                  className="flex flex-col gap-4 p-5 transition hover:bg-[#171A21] md:flex-row md:items-center md:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-3">
                      <span className="rounded-lg border border-[#D4AF5A]/30 bg-[#D4AF5A]/10 px-3 py-1 text-xs font-medium text-[#E8CC83]">
                        {query.category}
                      </span>

                      <span className="text-xs text-[#858995]">
                        Query #{query.id}
                      </span>
                    </div>

                    <h3 className="font-semibold text-white">
                      {query.submitted_by_name || 'Customer'}
                    </h3>

                    <p className="mt-1 text-sm text-[#858995]">
                      {query.submitted_by_email || 'Email unavailable'}
                    </p>

                    <p className="mt-3 line-clamp-2 text-sm text-[#B8BAC3]">
                      {query.query}
                    </p>

                    <p className="mt-2 text-xs text-[#858995]">
                      Submitted: {formatDate(query.created_at)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedQuery(query)
                      setActionError('')
                    }}
                    className="flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#D4AF5A]/30 bg-[#D4AF5A]/10 px-5 py-3 text-sm font-medium text-[#E8CC83] transition hover:bg-[#D4AF5A]/20"
                  >
                    <Eye size={17} />
                    View Query
                  </button>
                </div>
              ))}
            </div>
          </div>
        )
      )}

      {/* Query Details Modal */}
      {selectedQuery && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-[#30333C] bg-[#111319] shadow-2xl">

            <div className="flex items-center justify-between border-b border-[#30333C] p-5">
              <div>
                <h2 className="text-lg font-bold text-[#E8CC83]">
                  Query Details
                </h2>
                <p className="mt-1 text-xs text-[#858995]">
                  Query #{selectedQuery.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedQuery(null)}
                className="rounded-lg p-2 text-[#858995] transition hover:bg-[#252832] hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-6">

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#30333C] bg-[#090A0D] p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs text-[#858995]">
                    <UserRound size={15} />
                    Customer
                  </div>
                  <p className="text-sm font-medium text-white">
                    {selectedQuery.submitted_by_name || 'Customer'}
                  </p>
                </div>

                <div className="rounded-xl border border-[#30333C] bg-[#090A0D] p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs text-[#858995]">
                    <Mail size={15} />
                    Email
                  </div>
                  <p className="break-all text-sm text-white">
                    {selectedQuery.submitted_by_email || 'Unavailable'}
                  </p>
                </div>

                <div className="rounded-xl border border-[#30333C] bg-[#090A0D] p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs text-[#858995]">
                    <Ticket size={15} />
                    Category
                  </div>
                  <p className="text-sm font-medium text-[#E8CC83]">
                    {selectedQuery.category}
                  </p>
                </div>

                <div className="rounded-xl border border-[#30333C] bg-[#090A0D] p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs text-[#858995]">
                    <Calendar size={15} />
                    Submitted
                  </div>
                  <p className="text-sm text-white">
                    {formatDate(selectedQuery.created_at)}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-semibold text-[#E8CC83]">
                  Customer Query
                </h3>
                <div className="whitespace-pre-wrap rounded-xl border border-[#30333C] bg-[#090A0D] p-5 text-sm leading-7 text-[#C0C5CE]">
                  {selectedQuery.query}
                </div>
              </div>

              {actionError && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                  {actionError}
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedQuery(null)}
                  className="rounded-xl border border-[#30333C] px-5 py-3 text-sm text-[#B8BAC3] transition hover:bg-[#252832]"
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={handleCreateTicket}
                  disabled={creatingTicket}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#D4AF5A] px-5 py-3 text-sm font-semibold text-[#090A0D] transition hover:bg-[#E8CC83] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {creatingTicket ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      Creating Ticket...
                    </>
                  ) : (
                    <>
                      <Ticket size={17} />
                      Create Ticket
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default AgentPendingQueries
