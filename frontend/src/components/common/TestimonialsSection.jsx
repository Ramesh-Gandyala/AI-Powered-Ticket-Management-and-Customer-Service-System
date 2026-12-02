
import { Star, Quote, Sparkles } from 'lucide-react'

const testimonials = [
  {
    name: 'Alex Morgan',
    role: 'Customer',
    initials: 'AM',
    feedback:
      'The ticket management process is incredibly smooth. I can submit my queries and track every update without any confusion.',
  },
  {
    name: 'Sophia Williams',
    role: 'Business Professional',
    initials: 'SW',
    feedback:
      'The intelligent support experience makes finding solutions much easier. Everything feels organized, transparent and efficient.',
  },
  {
    name: 'Daniel Anderson',
    role: 'Platform User',
    initials: 'DA',
    feedback:
      'I love how easy it is to communicate with the support team. The entire experience feels modern and professional.',
  },
]

function TestimonialsSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#090A0D] px-6 py-24 md:py-28">

      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#D4AF5A]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#C0C5CE]/[0.05] blur-[120px]" />

      <div className="mx-auto max-w-[1280px]">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF5A]/30 bg-[#D4AF5A]/[0.07] px-4 py-2 text-xs font-semibold tracking-[1.5px] text-[#E8CC83]">
            <Sparkles size={14} />
            CUSTOMER EXPERIENCES
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-5xl">
            What Our Users
            <span className="mt-2 block bg-gradient-to-r from-[#F0DDAA] via-[#D4AF5A] to-[#A88743] bg-clip-text text-transparent">
              Say About Us
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#AEB2BC]">
            Discover how a smarter and more organized support
            experience can make a difference.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((item) => (
            <div
              key={item.initials}
              className="group relative rounded-2xl border border-[#C0C5CE]/15 bg-gradient-to-br from-[#1C1F27]/90 to-[#111318]/95 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF5A]/45 hover:shadow-[0_18px_45px_rgba(0,0,0,0.4),0_0_25px_rgba(212,175,90,0.08)]"
            >

              {/* Quote Icon */}
              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF5A]/25 bg-[#D4AF5A]/10 text-[#E8CC83]">
                  <Quote size={23} />
                </div>

                <span className="text-xs font-semibold tracking-widest text-[#858995]">
                  VERIFIED EXPERIENCE
                </span>
              </div>

              {/* Stars */}
              <div className="mb-5 flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    fill="#D4AF5A"
                    className="text-[#D4AF5A]"
                  />
                ))}
              </div>

              {/* Feedback */}
              <p className="min-h-[120px] text-sm leading-8 text-[#B8BAC3]">
                "{item.feedback}"
              </p>

              {/* Divider */}
              <div className="my-7 h-px bg-gradient-to-r from-[#D4AF5A]/40 via-[#C0C5CE]/15 to-transparent" />

              {/* Customer Details */}
              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF5A]/40 bg-gradient-to-br from-[#D4AF5A] to-[#A88743] text-sm font-bold text-[#111111] shadow-[0_0_18px_rgba(212,175,90,0.12)]">
                  {item.initials}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#F5F5F5] transition-colors duration-300 group-hover:text-[#E8CC83]">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#858995]">
                    {item.role}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
