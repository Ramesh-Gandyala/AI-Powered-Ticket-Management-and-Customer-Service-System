
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, LoaderCircle } from 'lucide-react'

import { apiRequest } from '../../../../services/api/api'

function AdminGlobalSearch() {
  const navigate = useNavigate()

  const [searchTerm, setSearchTerm] = useState('')
  const [searchData, setSearchData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  // Fetch records from all Admin modules
  useEffect(() => {
    let isMounted = true

    const fetchSearchData = async () => {
      setLoading(true)
      setError(false)

      const requests = await Promise.allSettled([
        apiRequest('/all-tickets/', { method: 'GET' }, true),
        apiRequest('/auth/admin/customers/', { method: 'GET' }, true),
        apiRequest('/auth/admin/agents/', { method: 'GET' }, true),
        apiRequest('/faqs/', { method: 'GET' }, true),
      ])

      if (!isMounted) return

      const [ticketResult, customerResult, agentResult, faqResult] = requests

      const tickets =
        ticketResult.status === 'fulfilled'
          ? ticketResult.value.data || []
          : []

      const customers =
        customerResult.status === 'fulfilled'
          ? customerResult.value.data || []
          : []

      const agents =
        agentResult.status === 'fulfilled'
          ? agentResult.value.data || []
          : []

      const faqs =
        faqResult.status === 'fulfilled'
          ? faqResult.value.data || []
          : []

      const results = [
        ...tickets.map((ticket) => ({
          id: `ticket-${ticket.id}`,
          type: 'Ticket',
          title: ticket.ticket_id || `Ticket #${ticket.id}`,
          description: [
            ticket.customer_name,
            ticket.category,
            ticket.status,
            ticket.assigned_agent_name,
          ].filter(Boolean).join(' • '),
          searchText: [
            ticket.ticket_id,
            ticket.id,
            ticket.customer_name,
            ticket.category,
            ticket.status,
            ticket.assigned_agent_name,
            ticket.query,
          ].join(' ').toLowerCase(),
          path: '/admin/tickets',
        })),

        ...customers.map((customer) => ({
          id: `customer-${customer.id}`,
          type: 'Customer',
          title:
            `${customer.first_name || ''} ${customer.last_name || ''}`.trim() ||
            customer.username,
          description: [
            customer.email,
            customer.phone_number,
          ].filter(Boolean).join(' • '),
          searchText: [
            customer.id,
            customer.username,
            customer.first_name,
            customer.last_name,
            customer.email,
            customer.phone_number,
          ].join(' ').toLowerCase(),
          path: '/admin/customers',
        })),

        ...agents.map((agent) => ({
          id: `agent-${agent.id}`,
          type: 'Agent',
          title:
            `${agent.first_name || ''} ${agent.last_name || ''}`.trim() ||
            agent.username,
          description: [
            agent.email,
            agent.phone_number,
          ].filter(Boolean).join(' • '),
          searchText: [
            agent.id,
            agent.username,
            agent.first_name,
            agent.last_name,
            agent.email,
            agent.phone_number,
          ].join(' ').toLowerCase(),
          path: '/admin/agents',
        })),

        ...faqs.map((faq) => ({
          id: `faq-${faq.id}`,
          type: 'FAQ',
          title: faq.question,
          description: [
            faq.category_name,
            faq.is_published ? 'Published' : 'Unpublished',
          ].filter(Boolean).join(' • '),
          searchText: [
            faq.id,
            faq.question,
            faq.answer,
            faq.category_name,
            faq.is_published ? 'published' : 'unpublished',
          ].join(' ').toLowerCase(),
          path: '/admin/faqs',
        })),
      ]

      setSearchData(results)

      if (requests.every((result) => result.status === 'rejected')) {
        setError(true)
      }

      setLoading(false)
    }

    fetchSearchData()

    return () => {
      isMounted = false
    }
  }, [])

  // Filter matching records
  const filteredResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    if (query.length < 2) return []

    return searchData
      .filter((item) => item.searchText.includes(query))
      .slice(0, 10)
  }, [searchTerm, searchData])

  const handleResultClick = (path) => {
    navigate(path)
    setSearchTerm('')
  }

  return (
    <div className="relative w-full max-w-xs">

      {/* Search Input */}
      <div className="flex items-center gap-2 rounded-xl border border-[#30333C] bg-[#14161C] px-3 py-2.5 transition focus-within:border-[#D4AF5A]/60 sm:px-4">
        <Search size={18} className="shrink-0 text-[#B8BAC3]" />

        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search Admin..."
          aria-label="Search Admin dashboard"
          className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-[#858995]"
        />

        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm('')}
            aria-label="Clear search"
            className="shrink-0 text-[#858995] transition hover:text-white"
          >
            <X size={17} />
          </button>
        )}
      </div>

      {/* Search Results */}
      {searchTerm.trim().length >= 2 && (
        <div className="absolute right-0 top-full z-50 mt-3 max-h-96 w-[min(90vw,380px)] overflow-y-auto rounded-2xl border border-[#30333C] bg-[#14161C] shadow-2xl shadow-black/50">

          {loading ? (
            <div className="flex items-center justify-center gap-2 p-6 text-sm text-[#B8BAC3]">
              <LoaderCircle size={17} className="animate-spin text-[#D4AF5A]" />
              Loading search data...
            </div>
          ) : error ? (
            <p className="p-5 text-center text-sm text-red-400">
              Unable to load Admin search data. Please refresh the page.
            </p>
          ) : filteredResults.length > 0 ? (
            <div className="p-2">
              <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#858995]">
                Search Results ({filteredResults.length})
              </p>

              {filteredResults.map((result) => (
                <button
                  key={result.id}
                  type="button"
                  onClick={() => handleResultClick(result.path)}
                  className="w-full rounded-xl px-3 py-3 text-left transition hover:bg-[#1C1F27]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="truncate text-sm font-semibold text-white">
                      {result.title}
                    </span>

                    <span className="shrink-0 rounded-md border border-[#D4AF5A]/30 bg-[#D4AF5A]/10 px-2 py-1 text-[10px] font-semibold text-[#E8CC83]">
                      {result.type}
                    </span>
                  </div>

                  <p className="mt-1 truncate text-xs text-[#858995]">
                    {result.description || 'No additional information'}
                  </p>
                </button>
              ))}
            </div>
          ) : (
            <p className="p-6 text-center text-sm text-[#858995]">
              No matching records found.
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default AdminGlobalSearch
