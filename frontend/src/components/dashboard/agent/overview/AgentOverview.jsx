
import { useCallback, useEffect, useState } from 'react'
import {
  Ticket,
  CircleDot,
  Clock,
  CheckCircle,
  Archive,
  RefreshCw,
} from 'lucide-react'

import { apiRequest } from '../../../../services/api/api'

function AgentOverview() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const response = await apiRequest(
        '/agent/overview-stats/',
        {},
        true
      )

      setStats(response.data)
    } catch (err) {
      setError(err.message || 'Unable to load dashboard statistics.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  const statCards = [
    {
      title: 'Total Assigned Tickets',
      value: stats?.total_tickets ?? 0,
      icon: Ticket,
    },
    {
      title: 'Open Tickets',
      value: stats?.open_tickets ?? 0,
      icon: CircleDot,
    },
    {
      title: 'In Progress',
      value: stats?.in_progress_tickets ?? 0,
      icon: Clock,
    },
    {
      title: 'Resolved Tickets',
      value: stats?.resolved_tickets ?? 0,
      icon: CheckCircle,
    },
    {
      title: 'Closed Tickets',
      value: stats?.closed_tickets ?? 0,
      icon: Archive,
    },
  ]

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div>
        <h1 className="text-3xl font-bold text-[#D4AF5A]">
          Agent Overview
        </h1>

        <p className="mt-2 text-sm text-[#B8BAC3]">
          Monitor your assigned tickets and support activities.
        </p>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center rounded-2xl border border-[#30333C] bg-[#14161C] p-12">
          <RefreshCw
            size={22}
            className="animate-spin text-[#D4AF5A]"
          />
          <span className="ml-3 text-sm text-[#B8BAC3]">
            Loading dashboard statistics...
          </span>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-6">
          <p className="text-sm text-red-400">
            {error}
          </p>

          <button
            onClick={fetchStats}
            className="mt-4 flex items-center gap-2 rounded-lg border border-[#D4AF5A]/40 px-4 py-2 text-sm font-medium text-[#E8CC83] transition hover:bg-[#D4AF5A]/10"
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

            return (
              <div
                key={card.title}
                className="group rounded-2xl border border-[#30333C] bg-gradient-to-br from-[#181A21] to-[#101116] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF5A]/50 hover:shadow-[0_8px_30px_rgba(212,175,90,0.08)]"
              >
                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-sm font-medium text-[#B8BAC3]">
                      {card.title}
                    </p>

                    <h2 className="mt-4 text-3xl font-bold text-white">
                      {card.value}
                    </h2>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF5A]/30 bg-[#D4AF5A]/10 transition group-hover:bg-[#D4AF5A]/20">
                    <Icon
                      size={23}
                      className="text-[#D4AF5A]"
                    />
                  </div>

                </div>
              </div>
            )
          })}

        </div>
      )}

    </div>
  )
}

export default AgentOverview
