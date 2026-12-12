
import { useEffect, useState, useCallback } from 'react'
import {
  Search,
  RefreshCw,
  HelpCircle,
  ChevronDown,
  LoaderCircle,
  AlertCircle,
} from 'lucide-react'

import { apiRequest } from '../../../../services/api/api'

function AgentFAQs() {
  const [faqs, setFaqs] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [expandedFAQ, setExpandedFAQ] = useState(null)

  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')

  const [retryCount, setRetryCount] = useState(0)
  const [categoryRetryCount, setCategoryRetryCount] = useState(0)

  const fetchFAQs = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }

      setError('')

      const params = new URLSearchParams()

      if (search.trim()) {
        params.append('search', search.trim())
      }

      if (category) {
        params.append('category', category)
      }

      const queryString = params.toString()

      const response = await apiRequest(
        `/faqs/${queryString ? `?${queryString}` : ''}`,
        {},
        true
      )

      setFaqs(response.data || [])
    } catch (err) {
      setError(err.message || 'Unable to load FAQs.')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [search, category])

  useEffect(() => {
    let isMounted = true

    const loadCategories = async () => {
      try {
        const response = await apiRequest(
          '/faqs/categories/',
          {},
          true
        )

        if (isMounted) {
          setCategories(response.data || [])
        }
      } catch (err) {
        console.error('Unable to load FAQ categories:', err)
      }
    }

    loadCategories()

    return () => {
      isMounted = false
    }
  }, [categoryRetryCount])

  useEffect(() => {
    let isMounted = true

    const loadFAQs = async () => {
      try {
        const params = new URLSearchParams()

        if (search.trim()) {
          params.append('search', search.trim())
        }

        if (category) {
          params.append('category', category)
        }

        const queryString = params.toString()

        const response = await apiRequest(
          `/faqs/${queryString ? `?${queryString}` : ''}`,
          {},
          true
        )

        if (isMounted) {
          setFaqs(response.data || [])
          setError('')
        }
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

    const timeout = setTimeout(() => {
      loadFAQs()
    }, 300)

    return () => {
      isMounted = false
      clearTimeout(timeout)
    }
  }, [search, category, retryCount])

  const handleRefresh = () => {
    setRefreshing(true)
    fetchFAQs(true)
  }

  const handleRetry = () => {
    setLoading(true)
    setError('')
    setRetryCount((previous) => previous + 1)
  }

  const handleCategoryRetry = () => {
    setCategoryRetryCount((previous) => previous + 1)
  }

  return (
    <div className="min-h-screen bg-[#090A0D] p-6 text-white md:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#E8CC83]">
            Frequently Asked Questions
          </h1>

          <p className="mt-2 text-sm text-[#858995]">
            Find answers to common customer support questions.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-2 rounded-xl border border-[#D4AF5A]/30 bg-[#D4AF5A]/10 px-4 py-2.5 text-sm text-[#E8CC83] transition hover:bg-[#D4AF5A]/20 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={refreshing ? 'animate-spin' : ''}
          />
          Refresh
        </button>
      </div>

      {/* Search and Category Filter */}
      <div className="mb-6 grid gap-4 md:grid-cols-2">

        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858995]"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions or answers..."
            className="w-full rounded-xl border border-[#30333C] bg-[#111319] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-[#858995] focus:border-[#D4AF5A]/60"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-xl border border-[#30333C] bg-[#111319] px-4 py-3 text-sm text-[#B8BAC3] outline-none focus:border-[#D4AF5A]/60"
        >
          <option value="">All Categories</option>

          {categories.map((item) => (
            <option key={item.id} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>

      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex items-center justify-center rounded-2xl border border-[#30333C] bg-[#111319] py-20">
          <LoaderCircle
            size={22}
            className="mr-3 animate-spin text-[#D4AF5A]"
          />

          <span className="text-sm text-[#B8BAC3]">
            Loading FAQs...
          </span>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6">
          <div className="flex items-center gap-3 text-red-400">
            <AlertCircle size={20} />
            <p className="text-sm">{error}</p>
          </div>

          <button
            type="button"
            onClick={handleRetry}
            className="mt-4 text-sm text-[#E8CC83] hover:underline"
          >
            Try Again
          </button>
        </div>
      ) : faqs.length === 0 ? (
        <div className="rounded-2xl border border-[#30333C] bg-[#111319] py-20 text-center">
          <HelpCircle
            size={42}
            className="mx-auto mb-4 text-[#858995]"
          />

          <h2 className="text-lg font-semibold text-white">
            No FAQs Found
          </h2>

          <p className="mt-2 text-sm text-[#858995]">
            No published FAQs match your search.
          </p>
        </div>
      ) : (
        <div className="space-y-4">

          <p className="text-sm text-[#858995]">
            {faqs.length} published FAQ{faqs.length !== 1 ? 's' : ''} available
          </p>

          {faqs.map((faq) => {
            const isExpanded = expandedFAQ === faq.id

            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-2xl border border-[#30333C] bg-[#111319] transition hover:border-[#D4AF5A]/30"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedFAQ(isExpanded ? null : faq.id)
                  }
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <div className="min-w-0">
                    <span className="mb-3 inline-block rounded-lg border border-[#D4AF5A]/30 bg-[#D4AF5A]/10 px-3 py-1 text-xs text-[#E8CC83]">
                      {faq.category_name || faq.category_ref?.name || 'General'}
                    </span>

                    <h3 className="font-semibold text-white">
                      {faq.question}
                    </h3>
                  </div>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[#D4AF5A] transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="border-t border-[#30333C] bg-[#090A0D] px-5 py-5">
                    <p className="whitespace-pre-wrap text-sm leading-7 text-[#B8BAC3]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            )
          })}

        </div>
      )}

      {/* Category refresh fallback */}
      {categories.length === 0 && (
        <button
          type="button"
          onClick={handleCategoryRetry}
          className="mt-4 text-xs text-[#858995] hover:text-[#E8CC83]"
        >
          Reload FAQ categories
        </button>
      )}

    </div>
  )
}

export default AgentFAQs
