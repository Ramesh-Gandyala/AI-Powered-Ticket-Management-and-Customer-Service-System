import { useEffect, useState } from 'react'
import {
  Ticket,
  Clock3,
  CheckCircle2,
  Users,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

import { apiRequest } from '../../../../services/api/api'

// Temporary initial values.
// These will be replaced with Django API data later.


function AdminOverview() {
  const [tickets, setTickets] = useState([])
  const [activeUsers, setActiveUsers] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch Admin Overview Data
  useEffect(() => {
    const fetchOverviewData = async () => {
      try {
        setLoading(true)
        setError('')

        const [ticketResponse, userResponse] = await Promise.all([
          apiRequest('/all-tickets/', { method: 'GET' }, true),
          apiRequest('/auth/admin/overview-stats/', { method: 'GET' }, true),
        ])

        setTickets(ticketResponse.data || [])
        setActiveUsers(userResponse.data?.active_users || 0)

      } catch (err) {
        setError(err.message || 'Unable to load dashboard data.')
      } finally {
        setLoading(false)
      }
    }

    fetchOverviewData()
  }, [])

  // Calculate Ticket Statistics
  const totalTickets = tickets.length

  const pendingTickets = tickets.filter(
    (ticket) =>
      ticket.status === 'OPEN' ||
      ticket.status === 'IN_PROGRESS'
  ).length

  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === 'RESOLVED'
  ).length

  // Dashboard Statistics
  const stats = [
    {
      title: 'Total Tickets',
      value: totalTickets,
      change: 'Live',
      positive: true,
      icon: Ticket,
    },
    {
      title: 'Pending Tickets',
      value: pendingTickets,
      change: 'Live',
      positive: true,
      icon: Clock3,
    },
    {
      title: 'Resolved Tickets',
      value: resolvedTickets,
      change: 'Live',
      positive: true,
      icon: CheckCircle2,
    },
    {
      title: 'Active Users',
      value: activeUsers,
      change: 'Live',
      positive: true,
      icon: Users,
    },
  ]

    // Calculate Ticket Distribution Percentages
  const otherTickets = totalTickets - pendingTickets - resolvedTickets

  const getPercentage = (count) => {
    if (totalTickets === 0) return 0
    return Math.round((count / totalTickets) * 100)
  }

  const summaryStats = [
    {
      label: 'Resolved',
      value: getPercentage(resolvedTickets),
      color: 'bg-[#D4AF5A]',
    },
    {
      label: 'Pending',
      value: getPercentage(pendingTickets),
      color: 'bg-amber-400',
    },
    {
      label: 'Other',
      value: getPercentage(otherTickets),
      color: 'bg-slate-400',
    },
  ]

    // Calculate Monthly Ticket Activity (Last 6 Months)
  const monthlyTicketActivity = Array.from(
    { length: 6 },
    (_, index) => {
      const date = new Date()
      date.setDate(1)
      date.setMonth(date.getMonth() - (5 - index))

      const month = date.getMonth()
      const year = date.getFullYear()

      const count = tickets.filter((ticket) => {
        if (!ticket.created_at) return false

        const ticketDate = new Date(ticket.created_at)

        return (
          ticketDate.getMonth() === month &&
          ticketDate.getFullYear() === year
        )
      }).length

      return {
        month: date.toLocaleString('en-US', { month: 'short' }),
        tickets: count,
      }
    }
  )
  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8">

      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Dashboard Overview
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#858995]">
          Monitor your support system's performance and activity.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 sm:gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          const TrendIcon = stat.positive ? TrendingUp : TrendingDown

          return (
            <div
              key={stat.title}
              className="min-w-0 rounded-2xl border border-[#30333C] bg-gradient-to-br from-[#181A21] to-[#101116] p-5 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF5A]/50 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF5A]/20 bg-[#D4AF5A]/10 sm:h-12 sm:w-12">
                  <Icon size={22} className="text-[#D4AF5A]" />
                </div>

                <span className="flex items-center gap-1 text-xs font-semibold text-[#858995]">
                  <TrendIcon size={14} />
                  {stat.change}
                </span>
              </div>

              <div className="mt-5 sm:mt-6">
                <p className="text-sm text-[#858995]">
                  {stat.title}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-wide text-white sm:text-3xl">
                  {stat.value.toLocaleString()}
                </h2>
              </div>
            </div>
          )
        })}
      </div>

      {/* Analytics and Summary */}
      <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-3 sm:gap-6">

        {/* Ticket Activity */}
        <div className="min-w-0 rounded-2xl border border-[#30333C] bg-[#14161C] p-5 sm:p-6 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Ticket Activity
              </h2>
              <p className="mt-1 text-xs text-[#858995]">
                Overview of your ticket performance
              </p>
            </div>

            <span className="rounded-lg border border-[#30333C] bg-[#1C1F27] px-3 py-2 text-xs text-[#B8BAC3]">
              This Month
            </span>
          </div>
            <div className="mt-8 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={monthlyTicketActivity}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#30333C"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="month"
                    stroke="#858995"
                    tick={{ fill: '#B8BAC3', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    allowDecimals={false}
                    stroke="#858995"
                    tick={{ fill: '#B8BAC3', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#14161C',
                      border: '1px solid #D4AF5A',
                      borderRadius: '10px',
                      color: '#F5F5F5',
                    }}
                    labelStyle={{ color: '#E8CC83' }}
                    itemStyle={{ color: '#D4AF5A' }}
                    formatter={(value) => [value, 'Tickets']}
                  />

                  <Bar
                    dataKey="tickets"
                    fill="#D4AF5A"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={45}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
        </div>

        {/* Quick Summary */}
        <div className="min-w-0 rounded-2xl border border-[#30333C] bg-[#14161C] p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-white">
            Quick Summary
          </h2>

          <p className="mt-1 text-xs text-[#858995]">
            Current ticket distribution
          </p>

          <div className="mt-7 space-y-6">
            {summaryStats.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex justify-between gap-3 text-sm">
                  <span className="text-[#B8BAC3]">{item.label}</span>
                  <span className="text-white">{item.value}%</span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-[#30333C]">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all duration-500`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}

export default AdminOverview
