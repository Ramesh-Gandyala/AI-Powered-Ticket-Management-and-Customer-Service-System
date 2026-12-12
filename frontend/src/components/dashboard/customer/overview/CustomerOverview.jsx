
import { useEffect, useState } from 'react'
import {
  MessageSquarePlus,
  MessagesSquare,
  Ticket,
  RefreshCw,
  ArrowRight,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { apiRequest } from '../../../../services/api/api'

function CustomerOverview() {
  const navigate = useNavigate()

  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  // Fetch dashboard data
  useEffect(() => {
    let isMounted = true

    const loadOverviewData = async () => {
      try {
        const [, ticketsResponse] = await Promise.all([
          apiRequest('/my-queries/', {}, true),
          apiRequest('/my-tickets/', {}, true),
        ])

        if (!isMounted) return

        setTickets(ticketsResponse.data || [])
        setError('')
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load dashboard information.')
        }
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

  // Refresh dashboard data
  const handleRefresh = () => {
    setLoading(true)
    setError('')
    setRetryCount((previous) => previous + 1)
  }

  const formatDate = (date) => {
    if (!date) return 'N/A'

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  const cards = [
    {
      title: 'Raise Query',
      description: 'Submit a new support request.',
      icon: MessageSquarePlus,
      path: '/customer/raise-query',
    },
    {
      title: 'My Queries',
      description: 'View your submitted queries.',
      icon: MessagesSquare,
      path: '/customer/queries',
    },
    {
      title: 'My Tickets',
      description: 'Track your support tickets.',
      icon: Ticket,
      path: '/customer/tickets',
    },
  ]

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
      <div className="flex min-h-[350px] items-center justify-center">
        <div className="text-center">
          <RefreshCw
            size={30}
            className="mx-auto animate-spin text-[#D4AF5A]"
          />
          <p className="mt-4 text-sm text-[#B8BAC3]">
            Loading your dashboard...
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
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#D4AF5A] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#E8CC83]"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            Customer Overview
          </h1>
          <p className="mt-2 text-sm text-[#858995]">
            Manage your queries and support tickets.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-[#30333C] bg-[#14161C] px-4 py-2.5 text-sm text-[#B8BAC3] transition hover:border-[#D4AF5A]/50 hover:text-[#D4AF5A]"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Main Navigation Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon

          return (
            <button
              key={card.title}
              type="button"
              onClick={() => navigate(card.path)}
              className="group flex items-center justify-between rounded-2xl border border-[#30333C] bg-[#111319] p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-[#D4AF5A]/50 hover:bg-[#171920]"
            >
              <div>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF5A]/20 bg-[#D4AF5A]/10">
                  <Icon size={23} className="text-[#D4AF5A]" />
                </div>

                <h2 className="text-lg font-semibold text-white">
                  {card.title}
                </h2>

                <p className="mt-2 text-sm text-[#858995]">
                  {card.description}
                </p>
              </div>

              <ArrowRight
                size={20}
                className="shrink-0 text-[#D4AF5A] transition group-hover:translate-x-1"
              />
            </button>
          )
        })}
      </div>

      {/* Recent Tickets */}
      <div className="rounded-2xl border border-[#30333C] bg-[#111319] p-5 sm:p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Recent Tickets
            </h2>
            <p className="mt-1 text-xs text-[#858995]">
              Your latest support requests
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/customer/tickets')}
            className="flex items-center gap-1 text-sm text-[#D4AF5A] transition hover:text-[#E8CC83]"
          >
            View All <ArrowRight size={15} />
          </button>
        </div>

        {tickets.length === 0 ? (
          <div className="py-10 text-center">
            <Ticket size={30} className="mx-auto text-[#858995]" />
            <p className="mt-3 text-sm text-[#B8BAC3]">
              You haven't created any tickets yet.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {tickets.slice(0, 5).map((ticket) => (
              <div
                key={ticket.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[#30333C] bg-[#090A0D] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-semibold text-[#E8CC83]">
                    {ticket.ticket_id}
                  </p>
                  <p className="mt-1 text-xs text-[#858995]">
                    {ticket.category || 'General'} · Created{' '}
                    {formatDate(ticket.created_at)}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full border px-3 py-1 text-xs font-medium ${getStatusStyle(ticket.status)}`}
                >
                  {(ticket.status || 'UNKNOWN').replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default CustomerOverview
