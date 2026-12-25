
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
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-transparent px-6 py-24 md:py-28"
    >
      {/* Ambient Blue and White Lighting */}

      <div className="mx-auto max-w-[1280px]">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#B9DCFF]/30 bg-[#75B8FF]/10 px-4 py-2 text-xs font-semibold tracking-[1.5px] text-[#DCEBFF] shadow-[0_0_20px_rgba(40,123,255,0.12)]">
            <Sparkles size={14} className="text-[#75B8FF]" />
            CUSTOMER EXPERIENCES
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-[#F4F8FF] sm:text-4xl lg:text-5xl">
            What Our Users
            <span className="mt-2 block bg-gradient-to-r from-[#FFFFFF] via-[#B9DCFF] to-[#58A5FF] bg-clip-text text-transparent">
              Say About Us
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#C1D2E8]">
            Discover how a smarter and more organized support
            experience can make a difference.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((item) => (
            <div
              key={item.initials}
              className="group relative overflow-hidden rounded-2xl border border-[#B9DCFF]/30 bg-gradient-to-br from-[#29476B]/95 via-[#1B3554]/95 to-[#122640]/95 p-8 shadow-[0_12px_35px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-[#75B8FF]/60 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35),0_0_30px_rgba(40,123,255,0.16)]"
            >
              {/* Subtle Card Lighting */}
              <div className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-[#75B8FF]/10 blur-[65px] transition-opacity duration-500 group-hover:bg-[#75B8FF]/20" />

              {/* Quote Icon */}
              <div className="relative mb-7 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B9DCFF]/30 bg-gradient-to-br from-[#75B8FF]/25 to-[#287BFF]/15 text-[#DCEBFF] shadow-[0_0_20px_rgba(40,123,255,0.12)] transition-all duration-300 group-hover:border-[#75B8FF]/60 group-hover:shadow-[0_0_25px_rgba(40,123,255,0.22)]">
                  <Quote size={23} />
                </div>

                <span className="text-xs font-semibold tracking-widest text-[#AFC8E5]">
                  VERIFIED EXPERIENCE
                </span>
              </div>

              {/* Stars */}
              <div className="relative mb-5 flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    fill="#75B8FF"
                    className="text-[#75B8FF]"
                  />
                ))}
              </div>

              {/* Feedback */}
              <p className="relative min-h-[120px] text-sm leading-8 text-[#D0DFF0]">
                "{item.feedback}"
              </p>

              {/* Divider */}
              <div className="my-7 h-px bg-gradient-to-r from-[#75B8FF]/50 via-[#B9DCFF]/25 to-transparent" />

              {/* Customer Details */}
              <div className="relative flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B9DCFF]/50 bg-gradient-to-br from-[#B9DCFF] via-[#75B8FF] to-[#287BFF] text-sm font-bold text-[#102039] shadow-[0_0_20px_rgba(40,123,255,0.20)]">
                  {item.initials}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#F4F8FF] transition-colors duration-300 group-hover:text-[#75B8FF]">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#AFC8E5]">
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
