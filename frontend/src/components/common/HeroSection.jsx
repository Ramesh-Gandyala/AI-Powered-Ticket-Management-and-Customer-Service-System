import { useState } from 'react'
import { Link } from 'react-router-dom'
import FeatureOrbit from './FeatureOrbit'
import TypedLine from './TypedLine'
import UltronChatWidget from './UltronChatWidget'

function HeroSection() {
  const [isUltronOpen, setIsUltronOpen] = useState(false)

  return (
    <>
      <section id="home" className="tms-hero">
        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-6 py-16 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-3 rounded-full border border-[#2B5C8F] px-5 py-3 font-mono text-xs uppercase tracking-[3px] text-[#22C3E6]">
              <span className="h-2 w-2 rounded-full bg-[#22C3E6]" />
              Intelligent ticket management
            </p>

            <h1 className="mt-10 text-5xl leading-[1.25] tracking-tight text-[#F0F6FF] lg:text-[68px]">
              We simplify the
              <span className="block bg-gradient-to-r from-[#22B5E8] via-[#3D86FF] to-[#7FE0F5] bg-clip-text text-transparent">
                customer support
              </span>
              your business runs on.
            </h1>

            <p className="mt-8 max-w-[720px] text-lg leading-9 text-[#91A8C5]">
              TMS brings customer queries, support tickets and FAQs into one place,
              with dashboards for customers, agents and admins and an AI assistant
              to help you find answers faster.
            </p>

            <TypedLine />

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register" className="rounded-2xl bg-gradient-to-r from-[#22C3E6] to-[#3D7BFF] px-9 py-5 font-medium text-[#050B16] shadow-[0_14px_40px_rgba(34,181,232,0.3)]">
                Get started →
              </Link>
              <a href="#features" className="rounded-2xl border border-[#2F456B] bg-white/[0.03] px-9 py-5 font-medium text-white">
                Explore features
              </a>
            </div>
          </div>

          <FeatureOrbit
            isChatOpen={isUltronOpen}
            onOpenChat={() => setIsUltronOpen(true)}
          />
        </div>
      </section>

      {/* ULTRON AI Chat Popup */}
      <UltronChatWidget
        isOpen={isUltronOpen}
        onClose={() => setIsUltronOpen(false)}
      />
    </>
  )
}

export default HeroSection