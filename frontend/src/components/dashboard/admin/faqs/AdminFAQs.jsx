
import { useEffect, useState } from 'react'
import { apiRequest } from '../../../../services/api/api'
import AdminLayout from '../layout/AdminLayout'

function AdminFAQs() {
  const [faqs, setFaqs] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('PUBLISHED')

  useEffect(() => {
    const fetchFAQData = async () => {
      try {
        setLoading(true)
        setError('')

        const [faqResponse, categoryResponse] = await Promise.all([
          apiRequest('/faqs/', { method: 'GET' }, true),
          apiRequest('/faqs/categories/', { method: 'GET' }, true),
        ])

        setFaqs(faqResponse.data || [])
        setCategories(categoryResponse.data || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchFAQData()
  }, [])

  const publishedFAQs = faqs.filter((faq) => faq.is_published)
  const unpublishedFAQs = faqs.filter((faq) => !faq.is_published)

  const displayedFAQs =
    activeTab === 'PUBLISHED' ? publishedFAQs : unpublishedFAQs

  return (
    <AdminLayout>
      <div className="space-y-8">

        {/* Page Heading */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            FAQ Management
          </h2>

          <p className="mt-2 text-sm text-[#858995]">
            Create, organize, edit and publish frequently asked questions.
          </p>
        </div>

        {loading && (
          <p className="text-[#D4AF5A]">
            Loading FAQs...
          </p>
        )}

        {error && (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            {/* FAQ Statistics */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

              <div className="rounded-2xl border border-[#30333C] bg-[#14161C] p-6">
                <p className="text-sm text-[#858995]">Total FAQs</p>
                <h3 className="mt-3 text-3xl font-bold text-white">
                  {faqs.length}
                </h3>
              </div>

              <div className="rounded-2xl border border-[#30333C] bg-[#14161C] p-6">
                <p className="text-sm text-[#858995]">Published FAQs</p>
                <h3 className="mt-3 text-3xl font-bold text-[#E8CC83]">
                  {publishedFAQs.length}
                </h3>
              </div>

              <div className="rounded-2xl border border-[#30333C] bg-[#14161C] p-6">
                <p className="text-sm text-[#858995]">Categories</p>
                <h3 className="mt-3 text-3xl font-bold text-[#D4AF5A]">
                  {categories.length}
                </h3>
              </div>

            </div>

            {/* Published and Unpublished Tabs */}
            <div className="rounded-2xl border border-[#30333C] bg-[#14161C] p-5">

              <div className="flex flex-wrap gap-3">

                <button
                  type="button"
                  onClick={() => setActiveTab('PUBLISHED')}
                  className={`rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                    activeTab === 'PUBLISHED'
                      ? 'border-[#D4AF5A] bg-[#D4AF5A]/10 text-[#E8CC83]'
                      : 'border-[#30333C] text-[#858995] hover:border-[#D4AF5A]/50 hover:text-white'
                  }`}
                >
                  Published FAQs ({publishedFAQs.length})
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('UNPUBLISHED')}
                  className={`rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                    activeTab === 'UNPUBLISHED'
                      ? 'border-[#D4AF5A] bg-[#D4AF5A]/10 text-[#E8CC83]'
                      : 'border-[#30333C] text-[#858995] hover:border-[#D4AF5A]/50 hover:text-white'
                  }`}
                >
                  Unpublished FAQs ({unpublishedFAQs.length})
                </button>

              </div>

            </div>

            {/* FAQ Records */}
            <div className="overflow-hidden rounded-2xl border border-[#30333C] bg-[#14161C]">

              <div className="border-b border-[#30333C] p-5">
                <h3 className="text-lg font-semibold text-white">
                  {activeTab === 'PUBLISHED'
                    ? 'Published FAQs'
                    : 'Unpublished FAQs'}
                </h3>

                <p className="mt-1 text-sm text-[#858995]">
                  {activeTab === 'PUBLISHED'
                    ? 'FAQs currently visible to Agents and Customers.'
                    : 'Draft FAQs visible only to Administrators.'}
                </p>
              </div>

              <div className="divide-y divide-[#30333C]">

                {displayedFAQs.length > 0 ? (
                  displayedFAQs.map((faq) => (
                    <div
                      key={faq.id}
                      className="p-5 transition hover:bg-[#1C1F27]/50"
                    >
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">

                        <div className="space-y-2">
                          <h4 className="font-semibold text-white">
                            {faq.question}
                          </h4>

                          <p className="text-sm leading-6 text-[#B8BAC3]">
                            {faq.answer}
                          </p>

                          <p className="text-xs text-[#858995]">
                            Category: {faq.category_name}
                          </p>
                        </div>

                        <span className={`inline-flex w-fit shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${
                          faq.is_published
                            ? 'border-[#D4AF5A]/40 bg-[#D4AF5A]/10 text-[#E8CC83]'
                            : 'border-[#858995]/40 bg-[#858995]/10 text-[#B8BAC3]'
                        }`}>
                          {faq.is_published ? 'Published' : 'Unpublished'}
                        </span>

                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-5 py-14 text-center">
                    <p className="text-base font-semibold text-white">
                      No {activeTab === 'PUBLISHED'
                        ? 'published'
                        : 'unpublished'} FAQs found.
                    </p>

                    <p className="mt-2 text-sm text-[#858995]">
                      {activeTab === 'UNPUBLISHED'
                        ? 'New FAQs will appear here until they are published.'
                        : 'Published FAQs will appear here.'}
                    </p>
                  </div>
                )}

              </div>
            </div>

          </>
        )}

      </div>
    </AdminLayout>
  )
}

export default AdminFAQs
