
import { useEffect, useState } from 'react'
import { MessageSquare, RefreshCw } from 'lucide-react'
import { apiRequest } from '../../../../services/api/api'

function CustomerMyQueries() {
  const [queries, setQueries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  // Fetch customer queries
  useEffect(() => {
    let isMounted = true

    const loadQueries = async () => {
      try {
        const response = await apiRequest('/my-queries/', {}, true)

        if (!isMounted) return

        setQueries(response.data || [])
        setError('')
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load your queries.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadQueries()

    return () => {
      isMounted = false
    }
  }, [retryCount])

  // Refresh queries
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
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getStatusStyle = (status) => {
    if (status === 'PENDING') {
      return 'border-amber-500/30 bg-amber-500/10 text-amber-400'
    }

    if (status === 'TICKET_CREATED') {
      return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
    }

    return 'border-[#91A8C5]/30 bg-[#91A8C5]/10 text-[#C1D2E8]'
  }

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="text-center">
          <RefreshCw
            size={28}
            className="mx-auto animate-spin text-[#4B9DFF]"
          />
          <p className="mt-3 text-sm text-[#C1D2E8]">
            Loading your queries...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-500/20 bg-[#0C1729] p-8 text-center">
        <p className="text-red-400">{error}</p>

        <button
          type="button"
          onClick={handleRefresh}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#4B9DFF] px-5 py-2.5 text-sm font-semibold text-black hover:bg-[#9CCBFF]"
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
            My Queries
          </h1>
          <p className="mt-2 text-sm text-[#91A8C5]">
            View and track the queries you have submitted.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-[#243A5C] bg-[#0F1C31] px-4 py-2.5 text-sm text-[#C1D2E8] transition hover:border-[#4B9DFF]/50 hover:text-[#4B9DFF]"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Query Count */}
      <div className="rounded-2xl border border-[#243A5C] bg-[#0C1729] p-5">
        <p className="text-sm text-[#91A8C5]">Total Submitted Queries</p>
        <p className="mt-2 text-3xl font-bold text-[#4B9DFF]">
          {queries.length}
        </p>
      </div>

      {/* Query List */}
      {queries.length === 0 ? (
        <div className="rounded-2xl border border-[#243A5C] bg-[#0C1729] px-5 py-12 text-center">
          <MessageSquare
            size={36}
            className="mx-auto text-[#91A8C5]"
          />
          <h2 className="mt-4 text-lg font-semibold text-white">
            No Queries Found
          </h2>
          <p className="mt-2 text-sm text-[#91A8C5]">
            You haven't submitted any support queries yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {queries.map((query) => (
            <div
              key={query.id}
              className="rounded-2xl border border-[#243A5C] bg-[#0C1729] p-5 transition hover:border-[#4B9DFF]/30 sm:p-6"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs text-[#91A8C5]">
                    Query #{query.id}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#9CCBFF]">
                    {query.category}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full border px-3 py-1 text-xs font-medium ${getStatusStyle(query.status)}`}
                >
                  {(query.status || 'UNKNOWN').replace('_', ' ')}
                </span>
              </div>

              <div className="mt-5 border-t border-[#243A5C] pt-4">
                <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#C1D2E8]">
                  {query.query}
                </p>

                <p className="mt-4 text-xs text-[#91A8C5]">
                  Submitted: {formatDate(query.created_at)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CustomerMyQueries
