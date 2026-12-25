
import {
  ArrowRight,
  Sparkles,
  MessageCircle,
} from 'lucide-react'

import { Link } from 'react-router-dom'

function CTASection() {
  return (
    <section
      className="relative isolate overflow-hidden bg-transparent px-6 py-24 md:py-28"
    >
      {/* Ambient Blue and White Lighting */}

      <div className="mx-auto max-w-[1150px]">

        {/* CTA Glass Panel */}
        <div className="group relative isolate overflow-hidden rounded-3xl border border-[#B9DCFF]/35 bg-gradient-to-br from-[#29476B]/95 via-[#1B3554]/95 to-[#122640] px-7 py-16 text-center shadow-[0_20px_70px_rgba(0,0,0,0.35),0_0_40px_rgba(40,123,255,0.15),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-2xl transition-all duration-500 hover:border-[#A8D4FF]/60 hover:shadow-[0_25px_80px_rgba(40,123,255,0.22),inset_0_1px_0_rgba(255,255,255,0.25)] sm:px-12 md:py-20">

          {/* Decorative Glass Reflections */}
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />

          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#75B8FF]/20 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#287BFF]/25 blur-[90px]" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DCEBFF]/[0.06] blur-[100px]" />

          {/* Top Badge */}
          <div className="relative mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-[#B9DCFF]/35 bg-[#DCEBFF]/[0.12] px-4 py-2 text-xs font-semibold tracking-widest text-[#DCEBFF] shadow-[0_0_25px_rgba(117,184,255,0.10)] backdrop-blur-xl">
            <Sparkles size={15} className="text-[#75B8FF]" />
            YOUR SUPPORT JOURNEY STARTS HERE
          </div>

          {/* Heading */}
          <h2 className="relative text-3xl font-bold leading-tight tracking-tight text-[#F0F6FF] sm:text-4xl lg:text-5xl">
            Ready for a Smarter

            <span className="mt-2 block bg-gradient-to-r from-white via-[#B9DCFF] to-[#58A5FF] bg-clip-text text-transparent">
              Support Experience?
            </span>
          </h2>

          {/* Description */}
          <p className="relative mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#C5D8EE] sm:text-base">
            Join us and experience a more organized way to
            submit queries, track tickets and connect with
            your support team.
          </p>

          {/* Action Buttons */}
          <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              to="/register"
              className="group/button inline-flex items-center justify-center gap-3 rounded-xl border border-[#A8D4FF]/60 bg-gradient-to-r from-[#398BFF] to-[#1763D8] px-8 py-4 text-sm font-bold text-white shadow-[0_8px_30px_rgba(40,123,255,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-white/70 hover:shadow-[0_12px_40px_rgba(75,155,255,0.55)]"
            >
              Get Started

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover/button:translate-x-1"
              />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#B9DCFF]/35 bg-[#DCEBFF]/[0.10] px-8 py-4 text-sm font-semibold text-[#EAF4FF] shadow-[0_4px_20px_rgba(75,155,255,0.10)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#B9DCFF]/70 hover:bg-[#DCEBFF]/[0.18] hover:text-white hover:shadow-[0_8px_30px_rgba(75,155,255,0.20)]"
            >
              <MessageCircle size={18} />
              Contact Us
            </Link>

          </div>

          {/* Bottom Accent */}
          <div className="relative mx-auto mt-14 h-px max-w-xs bg-gradient-to-r from-transparent via-[#75B8FF]/70 to-transparent shadow-[0_0_12px_rgba(117,184,255,0.35)]" />

          <p className="relative mt-5 text-xs tracking-wide text-[#B4CBE5]">
            Intelligent support. Seamless experience. Better results.
          </p>

        </div>
      </div>
    </section>
  )
}

export default CTASection
