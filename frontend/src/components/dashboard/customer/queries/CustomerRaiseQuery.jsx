
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Send, Sparkles } from 'lucide-react'

import { apiRequest } from '../../../../services/api/api'

function CustomerRaiseQuery() {
  const navigate = useNavigate()

  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    if (!query.trim()) {
      setError('Please enter your query details.')
      return
    }

    try {
      setLoading(true)

      const response = await apiRequest(
        '/raise-query/',
        {
          method: 'POST',
          body: JSON.stringify({
            query: query.trim(),
          }),
        },
        true
      )

      if (response.success) {
        setSuccess(
          `Your query has been submitted successfully. Query ID: ${response.data.id}`
        )

        setQuery('')

        // Show the newly submitted query in My Queries.
        setTimeout(() => {
          navigate('/customer/queries')
        }, 1500)
      } else {
        setError('Unable to submit your query. Please try again.')
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-full space-y-6 text-[#E4EEFB]">

      {/* Page Header */}
      <div>
        <button
          type="button"
          onClick={() => navigate('/customer/dashboard')}
          className="mb-5 flex items-center gap-2 text-sm text-[#C1D2E8] transition hover:text-[#9CCBFF]"
        >
          <ArrowLeft size={17} />
          Back to Overview
        </button>

        <h1 className="text-2xl font-bold text-[#9CCBFF] sm:text-3xl">
          Raise a Query
        </h1>

        <p className="mt-2 text-sm text-[#91A8C5]">
          Describe your issue and our support team will assist you.
        </p>
      </div>

      {/* Query Form */}
      <div className="w-full max-w-3xl rounded-2xl border border-[#243A5C] bg-[#0C1729] p-5 shadow-[0_0_25px_rgba(75,157,255,0.04)] sm:p-8">

        {/* ULTRON Information */}
        <div className="mb-7 flex items-start gap-3 rounded-xl border border-[#4B9DFF]/20 bg-[#4B9DFF]/5 p-4">
          <Sparkles
            size={21}
            className="mt-0.5 shrink-0 text-[#4B9DFF]"
          />

          <div>
            <h2 className="text-sm font-semibold text-[#9CCBFF]">
              ULTRON AI Query Classification
            </h2>

            <p className="mt-1 text-xs leading-5 text-[#C1D2E8]">
              ULTRON will automatically analyse your query and determine
              its category when you submit it.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Query Details */}
          <div>
            <label
              htmlFor="query"
              className="mb-2 block text-sm font-medium text-[#E4EEFB]"
            >
              Query Details
              <span className="ml-1 text-red-400">*</span>
            </label>

            <textarea
              id="query"
              name="query"
              rows={7}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Please describe your issue in detail..."
              disabled={loading}
              required
              className="w-full resize-y rounded-xl border border-[#243A5C] bg-[#070F1D] px-4 py-3 text-sm text-[#E4EEFB] outline-none transition placeholder:text-[#6D86A8] focus:border-[#4B9DFF] focus:ring-1 focus:ring-[#4B9DFF]/30 disabled:opacity-60"
            />

            <p className="mt-2 text-xs text-[#91A8C5]">
              Please provide enough details to help our support team
              understand your issue.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
            >
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div
              role="status"
              className="rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400"
            >
              {success}
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#4B9DFF]/40 bg-[#4B9DFF] px-6 py-3 text-sm font-semibold text-[#0C1729] transition hover:bg-[#9CCBFF] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {loading ? (
                'Submitting...'
              ) : (
                <>
                  <Send size={17} />
                  Submit Query
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default CustomerRaiseQuery
