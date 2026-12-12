
import { useEffect, useState } from 'react'
import {
  Ticket,
  Users,
  CheckCircle,
  Clock,
  RefreshCw,
} from 'lucide-react'

import { apiRequest } from '../../../../services/api/api'

function AdminOverview() {
  const [tickets, setTickets] = useState([])
  const [activeUsers, setActiveUsers] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    let isMounted = true

    const loadOverviewData = async () => {
      try {
        const [ticketResponse, userResponse] = await Promise.all([
          apiRequest('/all-tickets/', { method: 'GET' }, true),
          apiRequest('/auth/admin/overview-stats/', { method: 'GET' }, true),
        ])

        if (!isMounted) return

        setTickets(ticketResponse.data || [])
        setActiveUsers(userResponse.data?.active_users || 0)
        setError('')
      } catch (err) {
        if (!isMounted) return

        setError(err.message || 'Unable to load dashboard data.')
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadOverviewData()

    return () => {
      isMounted = false
    }
  }, [retryCount])

  const handleRetry = () => {
    setLoading(true)
    setError('')
    setRetryCount((previous) => previous + 1)
  }

  const totalTickets = tickets.length

  const openTickets = tickets.filter(
    (ticket) => ticket.status === 'OPEN',
  ).length

  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === 'RESOLVED',
  ).length

  const stats = [
    {
      title: 'Total Tickets',
      value: totalTickets,
      icon: Ticket,
    },
    {
      title: 'Active Users',
      value: activeUsers,
      icon: Users,
    },
    {
      title: 'Open Tickets',
      value: openTickets,
      icon: Clock,
    },
    {
      title: 'Resolved Tickets',
      value: resolvedTickets,
      icon: CheckCircle,
    },
  ]

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="flex items-center gap-3 text-[#D4AF5A]">
          <RefreshCw className="h-5 w-5 animate-spin" />
          <p>Loading dashboard overview...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-6 text-center">
        <p className="mb-4 text-red-400">{error}</p>

        <button
          type="button"
          onClick={handleRetry}
          className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF5A]/40 px-4 py-2 text-[#E8CC83] transition hover:bg-[#D4AF5A]/10"
        >
          <RefreshCw className="h-4 w-4" />
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#E8CC83]">
          Admin Overview
        </h1>

        <p className="mt-1 text-sm text-[#B8BAC3]">
          Monitor your ticket management system.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-[#D4AF5A]/20 bg-[#111111] p-5 transition hover:border-[#D4AF5A]/50"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#B8BAC3]">
                  {stat.title}
                </p>

                <Icon className="h-5 w-5 text-[#D4AF5A]" />
              </div>

              <p className="mt-4 text-3xl font-semibold text-white">
                {stat.value}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AdminOverview
