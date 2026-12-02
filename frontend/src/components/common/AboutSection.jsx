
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
      className="relative isolate overflow-hidden bg-[#0B0C10] px-6 py-24 md:py-28"
    >
      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#D4AF5A]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#C0C5CE]/[0.05] blur-[120px]" />

      <div className="mx-auto max-w-[1280px]">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF5A]/30 bg-[#D4AF5A]/[0.07] px-4 py-2 text-xs font-semibold tracking-[1.5px] text-[#E8CC83]">
            <Sparkles size={14} />
            GET TO KNOW US
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-5xl">
            Redefining the Way
            <span className="mt-2 block bg-gradient-to-r from-[#F0DDAA] via-[#D4AF5A] to-[#A88743] bg-clip-text text-transparent">
              Customer Support Works
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#AEB2BC]">
            TMS is an intelligent ticket management and customer
            service platform built to make support interactions
            more organized, transparent and efficient.
          </p>
        </div>

        {/* About Introduction */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left Content */}
          <div>

            <span className="text-xs font-semibold tracking-[2px] text-[#D4AF5A]">
              WHO WE ARE
            </span>

            <h3 className="mt-5 text-2xl font-bold leading-snug text-[#F5F5F5] sm:text-3xl">
              One Platform.
              <span className="block text-[#E8CC83]">
                Smarter Connections.
              </span>
              Better Support.
            </h3>

            <p className="mt-6 text-sm leading-8 text-[#AEB2BC]">
              Managing customer queries should not be complicated.
              TMS provides a centralized environment where customers
              can raise queries, agents can manage support tickets
              and administrators can oversee the entire workflow.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#AEB2BC]">
              With intelligent assistance, role-based access,
              notifications and a knowledge base, TMS brings
              essential customer service operations together
              in one streamlined experience.
            </p>

            <Link
              to="/login"
              className="group mt-8 inline-flex items-center gap-3 rounded-xl border border-[#D4AF5A]/40 bg-[#D4AF5A]/[0.07] px-6 py-3.5 text-sm font-semibold text-[#E8CC83] transition-all duration-300 hover:border-[#D4AF5A] hover:bg-[#D4AF5A]/[0.13] hover:shadow-[0_0_25px_rgba(212,175,90,0.12)]"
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

            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#D4AF5A]/10 via-transparent to-[#C0C5CE]/[0.06] blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF5A]/25 bg-gradient-to-br from-[#1C1F27] to-[#111318] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-10">

              {/* Decorative Icon */}
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF5A]/35 bg-[#D4AF5A]/10 text-[#E8CC83] shadow-[0_0_30px_rgba(212,175,90,0.1)]">
                <Sparkles size={30} />
              </div>

              <p className="text-xs font-semibold tracking-[2px] text-[#D4AF5A]">
                THE TMS APPROACH
              </p>

              <h3 className="mt-4 text-2xl font-bold leading-snug text-[#F5F5F5]">
                Bringing Every Support Interaction Together.
              </h3>

              <p className="mt-5 text-sm leading-8 text-[#AEB2BC]">
                From the first customer query to the final resolution,
                TMS creates a connected support journey with
                visibility, organization and intelligent assistance.
              </p>

              {/* Workflow Indicators */}
              <div className="mt-9 space-y-4">

                {[
                  'Centralized ticket management',
                  'Intelligent AI assistance',
                  'Transparent ticket tracking',
                  'Connected support workflows',
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 rounded-xl border border-[#C0C5CE]/10 bg-[#090A0D]/50 px-4 py-3 transition-all duration-300 hover:border-[#D4AF5A]/30"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#D4AF5A]/10 text-xs font-bold text-[#E8CC83]">
                      0{index + 1}
                    </span>

                    <span className="text-sm text-[#D5D7DE]">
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
            <p className="text-xs font-semibold tracking-[2px] text-[#D4AF5A]">
              WHAT DRIVES US
            </p>

            <h3 className="mt-4 text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
              Our Core Principles
            </h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {values.map((value) => {
              const Icon = value.icon

              return (
                <div
                  key={value.title}
                  className="group rounded-2xl border border-[#C0C5CE]/15 bg-gradient-to-br from-[#1C1F27]/90 to-[#111318]/95 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF5A]/45 hover:shadow-[0_18px_40px_rgba(0,0,0,0.35),0_0_25px_rgba(212,175,90,0.07)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF5A]/25 bg-[#D4AF5A]/10 text-[#E8CC83] transition-all duration-300 group-hover:bg-[#D4AF5A]/20">
                    <Icon size={23} />
                  </div>

                  <h4 className="mt-6 text-base font-bold text-[#F5F5F5] transition-colors duration-300 group-hover:text-[#E8CC83]">
                    {value.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[#AEB2BC]">
                    {value.description}
                  </p>

                  <div className="mt-6 h-[2px] w-9 rounded-full bg-gradient-to-r from-[#D4AF5A] to-[#A88743] transition-all duration-500 group-hover:w-16" />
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
