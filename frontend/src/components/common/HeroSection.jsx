
import { useState } from 'react'

import {
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import UltronChatWidget from '../common/UltronChatWidget'

function HeroSection() {
  const [isUltronOpen, setIsUltronOpen] = useState(false)

  return (
    <>
      <section
        id="home"
        className="relative isolate flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden bg-[#0B0C10] px-6 py-16"
      >
        {/* Background Glow */}
        <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[450px] w-[450px] rounded-full bg-[#D4AF5A]/10 blur-[130px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#C0C5CE]/[0.07] blur-[130px]" />

        {/* Centered Hero Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[900px] flex-col items-center text-center">

          {/* ULTRON AI Robot */}
          <div className="mb-7 flex justify-center">
            <button
              type="button"
              onClick={() => setIsUltronOpen(true)}
              aria-label="Open ULTRON AI chat"
              className="group inline-flex flex-col items-center rounded-2xl p-2 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF5A]"
            >
              {/* Robot Image and Ambient Glow */}
              <div className="relative flex items-center justify-center">

                {/* Gold Ambient Lighting */}
                <div className="pointer-events-none absolute inset-5 rounded-full bg-[#D4AF5A]/20 blur-3xl transition-all duration-300 group-hover:bg-[#D4AF5A]/35" />

                {/* Robot */}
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
            </button>
          </div>

          {/* Main Heading */}
          <h1 className="max-w-[800px] text-4xl font-bold leading-[1.2] tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-[64px]">
            Customer Support,
            <span className="mt-2 block bg-gradient-to-r from-[#F0DDAA] via-[#D4AF5A] to-[#A88743] bg-clip-text text-transparent">
              Simplified.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-[680px] text-base leading-8 text-[#B8BAC3] md:text-lg">
            Manage customer queries, track support tickets, and deliver
            faster solutions with an intelligent ticket management
            platform powered by AI.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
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
          <div className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-4">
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
      </section>

      {/* ULTRON Chat Popup */}
      <UltronChatWidget
        isOpen={isUltronOpen}
        onClose={() => setIsUltronOpen(false)}
      />
    </>
  )
}

export default HeroSection
