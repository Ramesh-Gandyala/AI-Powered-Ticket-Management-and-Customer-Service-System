
import { useEffect, useState } from 'react'
import {
  Search,
  RefreshCw,
  ChevronDown,
  CircleHelp,
} from 'lucide-react'

import { apiRequest } from '../../../../services/api/api'

function CustomerFAQs() {
  const [faqs, setFaqs] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [expandedFAQ, setExpandedFAQ] = useState(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  // Fetch FAQs when search, category, or retry changes
  useEffect(() => {
    let isMounted = true

    const loadFAQs = async () => {
      try {
        const params = new URLSearchParams()

        if (search.trim()) {
          params.append('search', search.trim())
        }

        if (selectedCategory) {
          params.append('category', selectedCategory)
        }

        const queryString = params.toString()

        const [faqResponse, categoryResponse] = await Promise.all([
          apiRequest(`/faqs/${queryString ? `?${queryString}` : ''}`, {}, true),
          apiRequest('/faqs/categories/', {}, true),
        ])

        if (!isMounted) return

        setFaqs(faqResponse.data || [])
        setCategories(categoryResponse.data || [])
        setError('')
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load FAQs.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadFAQs()

    return () => {
      isMounted = false
    }
  }, [search, selectedCategory, retryCount])

  // Refresh FAQs
  const handleRefresh = () => {
    setLoading(true)
    setError('')
    setRetryCount((previous) => previous + 1)
  }

  const toggleFAQ = (id) => {
    setExpandedFAQ((current) => current === id ? null : id)
  }

  return (
    <div className="min-h-full space-y-6 text-[#E4EEFB]">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[#4B9DFF]">
            <CircleHelp size={22} />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Help Center
            </span>
          </div>

          <h1 className="text-2xl font-bold text-[#9CCBFF] sm:text-3xl">
            Frequently Asked Questions
          </h1>

          <p className="mt-2 text-sm text-[#91A8C5]">
            Find answers to common questions about our support services.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="flex items-center justify-center gap-2 self-start rounded-xl border border-[#243A5C] px-4 py-2.5 text-sm text-[#C1D2E8] transition hover:border-[#4B9DFF]/50 hover:text-[#9CCBFF] disabled:opacity-50 sm:self-auto"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Search and Filter */}
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#243A5C] bg-[#0C1729] p-4 sm:grid-cols-2 sm:p-5">

        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91A8C5]"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions or answers..."
            className="w-full rounded-xl border border-[#243A5C] bg-[#070F1D] py-3 pl-11 pr-4 text-sm text-[#E4EEFB] outline-none transition placeholder:text-[#6D86A8] focus:border-[#4B9DFF]"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full rounded-xl border border-[#243A5C] bg-[#070F1D] px-4 py-3 text-sm text-[#C1D2E8] outline-none focus:border-[#4B9DFF]"
        >
          <option value="">All Categories</option>

          {categories.map((category) => (
            <option key={category.id} value={category.name}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
          <p className="text-sm text-red-400">{error}</p>

          <button
            type="button"
            onClick={handleRefresh}
            className="mt-3 text-sm font-medium text-[#9CCBFF] hover:underline"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex min-h-48 items-center justify-center gap-3 text-sm text-[#C1D2E8]">
          <RefreshCw size={20} className="animate-spin text-[#4B9DFF]" />
          Loading FAQs...
        </div>
      )}

      {/* FAQ List */}
      {!loading && !error && (
        <div className="space-y-4">

          <p className="text-sm text-[#91A8C5]">
            {faqs.length} {faqs.length === 1 ? 'question' : 'questions'} found
          </p>

          {faqs.length === 0 ? (
            <div className="rounded-2xl border border-[#243A5C] bg-[#0C1729] px-5 py-14 text-center">
              <CircleHelp size={35} className="mx-auto text-[#4B9DFF]" />

              <h2 className="mt-4 text-lg font-semibold text-[#9CCBFF]">
                No FAQs Found
              </h2>

              <p className="mt-2 text-sm text-[#91A8C5]">
                Try a different search term or category.
              </p>
            </div>
          ) : (
            faqs.map((faq) => {
              const isExpanded = expandedFAQ === faq.id

              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-xl border border-[#243A5C] bg-[#0C1729] transition hover:border-[#4B9DFF]/30"
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(faq.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <div className="min-w-0">
                      <span className="mb-2 inline-block rounded-md border border-[#4B9DFF]/20 bg-[#4B9DFF]/5 px-2 py-1 text-xs text-[#4B9DFF]">
                        {faq.category_name || faq.category || 'General'}
                      </span>

                      <h3 className="text-sm font-semibold leading-6 text-[#E4EEFB] sm:text-base">
                        {faq.question}
                      </h3>
                    </div>

                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-[#4B9DFF] transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="border-t border-[#243A5C] px-5 py-5">
                      <p className="whitespace-pre-line text-sm leading-7 text-[#C1D2E8]">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>
      )}
    </div>
  )
}

export default CustomerFAQs
