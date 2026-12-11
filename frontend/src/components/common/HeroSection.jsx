
import {
  ArrowRight,
  Ticket,
  Clock3,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react'

import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#0B0C10] px-6 py-20 md:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[450px] w-[450px] rounded-full bg-[#D4AF5A]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#C0C5CE]/[0.07] blur-[130px]" />

      <div className="mx-auto grid max-w-[1280px] items-center gap-16 lg:grid-cols-2">

        {/* Left Content */}
        <div className="relative z-10">

          {/* ULTRON AI Robot */}
          <div className="mb-7 flex justify-start">
            <Link
              to="/ai-support"
              aria-label="Interact with ULTRON AI"
              className="group inline-flex flex-col items-center rounded-2xl p-2 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF5A]"
            >
              {/* Robot Image and Ambient Glow */}
              <div className="relative flex items-center justify-center">

                {/* Gold Ambient Lighting */}
                <div className="pointer-events-none absolute inset-5 rounded-full bg-[#D4AF5A]/20 blur-3xl transition-all duration-300 group-hover:bg-[#D4AF5A]/35" />

                {/* Animated Robot */}
                <img
                  src="/images/ultron-robot.gif"
                  alt="ULTRON AI Assistant"
                  className="relative z-10 h-auto w-28 object-contain sm:w-36"
                />

              </div>

              {/* ULTRON AI Name */}
              <span className="mt-1 text-sm font-bold tracking-wider text-[#E8CC83] transition-colors duration-300 group-hover:text-[#F0DDAA]">
                ULTRON-AI
              </span>

              {/* Assistant Description */}
              <span className="mt-1 text-[10px] text-[#858995] transition-colors duration-300 group-hover:text-[#B8BAC3]">
                Your AI Support Assistant
              </span>
            </Link>
          </div>

          <h1 className="max-w-[620px] text-4xl font-bold leading-[1.2] tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-[58px]">
            Customer Support,
            <span className="mt-2 block bg-gradient-to-r from-[#F0DDAA] via-[#D4AF5A] to-[#A88743] bg-clip-text text-transparent">
              Simplified.
            </span>
          </h1>

          <p className="mt-7 max-w-[520px] text-base leading-8 text-[#B8BAC3] md:text-lg">
            Manage customer queries, track support tickets, and deliver
            faster solutions with an intelligent ticket management
            platform powered by AI.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/register"
              className="group inline-flex items-center gap-3 rounded-xl border border-[#E8CC83]/40 bg-gradient-to-r from-[#D4AF5A] to-[#A88743] px-7 py-4 text-sm font-bold text-[#111111] shadow-[0_8px_30px_rgba(212,175,90,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(212,175,90,0.35)]"
            >
              Get Started
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <a
              href="#features"
              className="rounded-xl border border-[#C0C5CE]/25 bg-[#FFFFFF]/[0.03] px-7 py-4 text-sm font-semibold text-[#E0E3E8] backdrop-blur-md transition-all duration-300 hover:border-[#D4AF5A]/60 hover:bg-[#D4AF5A]/[0.06] hover:text-[#E8CC83]"
            >
              Explore Features
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4">
            <div className="flex items-center gap-2 text-sm text-[#B8BAC3]">
              <CheckCircle2 size={17} className="text-[#D4AF5A]" />
              Easy Ticket Tracking
            </div>

            <div className="flex items-center gap-2 text-sm text-[#B8BAC3]">
              <CheckCircle2 size={17} className="text-[#D4AF5A]" />
              AI-Powered Assistance
            </div>
          </div>
        </div>

        {/* Right Dashboard Preview */}
        <div className="relative animate-[float_7s_ease-in-out_infinite]">

          {/* Decorative Glow */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[#D4AF5A]/15 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 h-64 w-64 rounded-full bg-[#C0C5CE]/10 blur-[100px]" />

          {/* Dashboard Card */}
          <div className="relative rounded-3xl border border-[#D4AF5A]/20 bg-gradient-to-br from-[#1C1F27]/95 to-[#101116]/95 p-5 shadow-[0_25px_80px_rgba(0,0,0,0.55),0_0_35px_rgba(212,175,90,0.07)] backdrop-blur-xl sm:p-7">

            {/* Dashboard Header */}
            <div className="flex items-center justify-between border-b border-[#C0C5CE]/15 pb-5">
              <div>
                <h3 className="text-lg font-bold text-[#F5F5F5]">
                  Support Overview
                </h3>
                <p className="mt-1 text-xs text-[#858995]">
                  Your support activity at a glance
                </p>
              </div>

              <div className="rounded-xl border border-[#D4AF5A]/20 bg-[#D4AF5A]/10 p-3">
                <Ticket size={21} className="text-[#E8CC83]" />
              </div>
            </div>

            {/* Statistics */}
            <div className="mt-6 grid grid-cols-2 gap-4">

              <div className="rounded-2xl border border-[#C0C5CE]/10 bg-[#FFFFFF]/[0.035] p-4 transition-all duration-300 hover:border-[#D4AF5A]/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#B8BAC3]">
                    Total Tickets
                  </span>
                  <Ticket size={17} className="text-[#D4AF5A]" />
                </div>

                <h2 className="mt-3 text-3xl font-bold text-[#F5F5F5]">
                  248
                </h2>

                <p className="mt-2 text-xs font-medium text-[#D4AF5A]">
                  All support requests
                </p>
              </div>

              <div className="rounded-2xl border border-[#C0C5CE]/10 bg-[#FFFFFF]/[0.035] p-4 transition-all duration-300 hover:border-[#D4AF5A]/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#B8BAC3]">
                    Resolved
                  </span>
                  <CheckCircle2 size={17} className="text-[#C0C5CE]" />
                </div>

                <h2 className="mt-3 text-3xl font-bold text-[#F5F5F5]">
                  186
                </h2>

                <p className="mt-2 text-xs font-medium text-[#C0C5CE]">
                  Successfully completed
                </p>
              </div>
            </div>

            {/* Recent Tickets */}
            <div className="mt-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#F5F5F5]">
                  Recent Tickets
                </h3>
                <span className="text-xs font-semibold text-[#E8CC83]">
                  View All
                </span>
              </div>

              <div className="space-y-3">

                <div className="flex items-center justify-between rounded-xl border border-[#C0C5CE]/10 bg-[#FFFFFF]/[0.025] p-4">
                  <div>
                    <p className="text-sm font-semibold text-[#E0E3E8]">
                      Login Issue
                    </p>
                    <p className="mt-1 text-xs text-[#858995]">
                      TMS-TECH-0024
                    </p>
                  </div>

                  <span className="rounded-full border border-[#D4AF5A]/25 bg-[#D4AF5A]/10 px-3 py-1.5 text-[11px] font-semibold text-[#E8CC83]">
                    Resolved
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#C0C5CE]/10 bg-[#FFFFFF]/[0.025] p-4">
                  <div>
                    <p className="text-sm font-semibold text-[#E0E3E8]">
                      Account Update
                    </p>
                    <p className="mt-1 text-xs text-[#858995]">
                      TMS-GEN-0018
                    </p>
                  </div>

                  <span className="rounded-full border border-[#C0C5CE]/20 bg-[#C0C5CE]/10 px-3 py-1.5 text-[11px] font-semibold text-[#C0C5CE]">
                    In Progress
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Activity */}
            <div className="mt-5 flex items-center justify-between rounded-xl border border-[#D4AF5A]/15 bg-[#D4AF5A]/[0.06] p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg border border-[#D4AF5A]/20 bg-[#D4AF5A]/10 p-2">
                  <Clock3 size={18} className="text-[#E8CC83]" />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#F5F5F5]">
                    Faster Resolutions
                  </p>
                  <p className="mt-1 text-[11px] text-[#AEB2BC]">
                    Keep every ticket on track
                  </p>
                </div>
              </div>

              <TrendingUp size={21} className="text-[#D4AF5A]" />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default HeroSection
