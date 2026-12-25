
import {
  Target,
  Lightbulb,
  ShieldCheck,
  Users,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To simplify customer service by bringing queries, ticket management and communication together in one intelligent platform.',
  },
  {
    icon: Lightbulb,
    title: 'Intelligent Innovation',
    description:
      'We integrate AI-powered assistance to help users find information and make support interactions more efficient.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust & Transparency',
    description:
      'We believe in organized workflows, clear ticket progress and secure, role-based access for every user.',
  },
  {
    icon: Users,
    title: 'People First',
    description:
      'We bring customers, support agents and administrators together to create a smoother support experience.',
  },
]

function AboutSection() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-transparent px-6 pt-24 pb-12 md:pt-28 md:pb-14"
    >
      {/* Ambient Blue and White Lighting */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#287BFF]/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#75B8FF]/20 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DCEBFF]/[0.06] blur-[120px]" />

      <div className="mx-auto max-w-[1280px]">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#B9DCFF]/30 bg-[#75B8FF]/10 px-4 py-2 text-xs font-semibold tracking-[1.5px] text-[#DCEBFF] shadow-[0_0_20px_rgba(40,123,255,0.12)]">
            <Sparkles size={14} className="text-[#75B8FF]" />
            GET TO KNOW US
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#F4F8FF] sm:text-4xl lg:text-5xl">
            Redefining the Way
            <span className="mt-2 block bg-gradient-to-r from-white via-[#B9DCFF] to-[#58A5FF] bg-clip-text text-transparent">
              Customer Support Works
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#C1D2E8]">
            TMS is an intelligent ticket management and customer
            service platform built to make support interactions
            more organized, transparent and efficient.
          </p>
        </div>

        {/* About Introduction */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left Content */}
          <div>

            <span className="text-xs font-semibold tracking-[2px] text-[#75B8FF]">
              WHO WE ARE
            </span>

            <h3 className="mt-5 text-2xl font-bold leading-snug text-[#F4F8FF] sm:text-3xl">
              One Platform.
              <span className="block text-[#75B8FF]">
                Smarter Connections.
              </span>
              Better Support.
            </h3>

            <p className="mt-6 text-sm leading-8 text-[#C1D2E8]">
              Managing customer queries should not be complicated.
              TMS provides a centralized environment where customers
              can raise queries, agents can manage support tickets
              and administrators can oversee the entire workflow.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#C1D2E8]">
              With intelligent assistance, role-based access,
              notifications and a knowledge base, TMS brings
              essential customer service operations together
              in one streamlined experience.
            </p>

            <Link
              to="/login"
              className="group mt-8 inline-flex items-center gap-3 rounded-xl border border-[#B9DCFF]/35 bg-gradient-to-r from-[#75B8FF]/15 to-[#287BFF]/10 px-6 py-3.5 text-sm font-semibold text-[#DCEBFF] shadow-[0_4px_20px_rgba(40,123,255,0.10)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#75B8FF]/70 hover:bg-[#75B8FF]/20 hover:shadow-[0_0_30px_rgba(40,123,255,0.20)]"
            >
              Explore Our Platform
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

          </div>

          {/* Right Visual Panel */}
          <div className="relative">

            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#287BFF]/20 via-transparent to-[#75B8FF]/15 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-[#B9DCFF]/35 bg-gradient-to-br from-[#29476B]/95 via-[#1B3554]/95 to-[#122640]/95 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl transition-all duration-500 hover:border-[#75B8FF]/55 sm:p-10">

              {/* Glass Reflection */}
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#75B8FF]/15 blur-[90px]" />

              {/* Decorative Icon */}
              <div className="relative mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#B9DCFF]/35 bg-gradient-to-br from-[#75B8FF]/25 to-[#287BFF]/15 text-[#DCEBFF] shadow-[0_0_30px_rgba(40,123,255,0.15)]">
                <Sparkles size={30} />
              </div>

              <p className="relative text-xs font-semibold tracking-[2px] text-[#75B8FF]">
                THE TMS APPROACH
              </p>

              <h3 className="relative mt-4 text-2xl font-bold leading-snug text-[#F4F8FF]">
                Bringing Every Support Interaction Together.
              </h3>

              <p className="relative mt-5 text-sm leading-8 text-[#C1D2E8]">
                From the first customer query to the final resolution,
                TMS creates a connected support journey with
                visibility, organization and intelligent assistance.
              </p>

              {/* Workflow Indicators */}
              <div className="relative mt-9 space-y-4">

                {[
                  'Centralized ticket management',
                  'Intelligent AI assistance',
                  'Transparent ticket tracking',
                  'Connected support workflows',
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 rounded-xl border border-[#B9DCFF]/25 bg-gradient-to-r from-[#75B8FF]/10 to-[#287BFF]/[0.08] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 hover:-translate-x-1 hover:border-[#75B8FF]/50 hover:bg-[#75B8FF]/15"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#B9DCFF]/30 bg-[#75B8FF]/15 text-xs font-bold text-[#DCEBFF]">
                      0{index + 1}
                    </span>

                    <span className="text-sm text-[#DCEBFF]">
                      {item}
                    </span>
                  </div>
                ))}

              </div>

            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-24">

          <div className="mb-10 text-center">
            <p className="text-xs font-semibold tracking-[2px] text-[#75B8FF]">
              WHAT DRIVES US
            </p>

            <h3 className="mt-4 text-2xl font-bold text-[#F4F8FF] sm:text-3xl">
              Our Core Principles
            </h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {values.map((value) => {
              const Icon = value.icon

              return (
                <div
                  key={value.title}
                  className="group relative overflow-hidden rounded-2xl border border-[#B9DCFF]/30 bg-gradient-to-br from-[#29476B]/95 via-[#1B3554]/95 to-[#122640]/95 p-7 shadow-[0_10px_30px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-[#75B8FF]/60 hover:shadow-[0_18px_45px_rgba(0,0,0,0.3),0_0_28px_rgba(40,123,255,0.15)]"
                >
                  {/* Card Lighting */}
                  <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#75B8FF]/10 blur-[55px] transition-all duration-500 group-hover:bg-[#75B8FF]/20" />

                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#B9DCFF]/30 bg-gradient-to-br from-[#75B8FF]/25 to-[#287BFF]/15 text-[#DCEBFF] shadow-[0_0_20px_rgba(40,123,255,0.12)] transition-all duration-300 group-hover:border-[#75B8FF]/60 group-hover:shadow-[0_0_25px_rgba(40,123,255,0.22)]">
                    <Icon size={23} />
                  </div>

                  <h4 className="relative mt-6 text-base font-bold text-[#F4F8FF] transition-colors duration-300 group-hover:text-[#75B8FF]">
                    {value.title}
                  </h4>

                  <p className="relative mt-3 text-sm leading-7 text-[#C1D2E8]">
                    {value.description}
                  </p>

                  <div className="relative mt-6 h-[2px] w-9 rounded-full bg-gradient-to-r from-[#75B8FF] to-[#287BFF] transition-all duration-500 group-hover:w-16" />
                </div>
              )
            })}

          </div>
        </div>

      </div>
    </section>
  )
}

export default AboutSection
