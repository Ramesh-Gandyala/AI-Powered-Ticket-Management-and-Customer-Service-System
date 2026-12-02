
import { ArrowRight, Sparkles, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

function CTASection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0D0E13] px-6 py-24 md:py-28">

      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF5A]/[0.09] blur-[130px]" />

      <div className="mx-auto max-w-[1150px]">

        {/* CTA Panel */}
        <div className="relative overflow-hidden rounded-3xl border border-[#D4AF5A]/30 bg-gradient-to-br from-[#1C1F27] via-[#14161C] to-[#101116] px-7 py-16 text-center shadow-[0_20px_70px_rgba(0,0,0,0.4),0_0_40px_rgba(212,175,90,0.06)] sm:px-12 md:py-20">

          {/* Decorative Glows */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D4AF5A]/[0.08] blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#C0C5CE]/[0.06] blur-[90px]" />

          {/* Top Badge */}
          <div className="relative mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-[#D4AF5A]/30 bg-[#D4AF5A]/[0.08] px-4 py-2 text-xs font-semibold tracking-widest text-[#E8CC83]">
            <Sparkles size={15} />
            YOUR SUPPORT JOURNEY STARTS HERE
          </div>

          {/* Heading */}
          <h2 className="relative text-3xl font-bold leading-tight tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-5xl">
            Ready for a Smarter
            <span className="mt-2 block bg-gradient-to-r from-[#F0DDAA] via-[#D4AF5A] to-[#A88743] bg-clip-text text-transparent">
              Support Experience?
            </span>
          </h2>

          {/* Description */}
          <p className="relative mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#AEB2BC] sm:text-base">
            Join us and experience a more organized way to
            submit queries, track tickets and connect with
            your support team.
          </p>

          {/* Buttons */}
          <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              to="/register"
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#D4AF5A] to-[#A88743] px-8 py-4 text-sm font-bold text-[#111111] shadow-[0_8px_25px_rgba(212,175,90,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(212,175,90,0.35)]"
            >
              Get Started
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#C0C5CE]/30 bg-[#C0C5CE]/[0.04] px-8 py-4 text-sm font-semibold text-[#D5D7DE] transition-all duration-300 hover:border-[#D4AF5A]/50 hover:bg-[#D4AF5A]/[0.07] hover:text-[#E8CC83]"
            >
              <MessageCircle size={18} />
              Contact Us
            </Link>

          </div>

          {/* Bottom Accent */}
          <div className="relative mx-auto mt-14 h-px max-w-xs bg-gradient-to-r from-transparent via-[#D4AF5A]/50 to-transparent" />

          <p className="relative mt-5 text-xs tracking-wide text-[#858995]">
            Intelligent support. Seamless experience. Better results.
          </p>

        </div>
      </div>
    </section>
  )
}

export default CTASection
