
import {
  Ticket,
  Bot,
  Users,
  Bell,
  BookOpen,
  ChartNoAxesCombined,
  ArrowUpRight,
} from 'lucide-react'

const features = [
  {
    icon: Ticket,
    title: 'Smart Ticket Management',
    description:
      'Create, assign, organize and track customer support tickets with a structured workflow.',
  },
  {
    icon: Bot,
    title: 'ULTRON AI Assistant',
    description:
      'Provide intelligent automated assistance and help customers find solutions faster.',
  },
  {
    icon: Users,
    title: 'Role-Based Access',
    description:
      'Dedicated experiences for Administrators, Support Agents and Customers.',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description:
      'Stay informed about ticket assignments, updates and important support activities.',
  },
  {
    icon: BookOpen,
    title: 'Knowledge Base',
    description:
      'Give customers quick access to frequently asked questions and helpful information.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Analytics & Reports',
    description:
      "Monitor ticket activity and understand your support team's performance.",
  },
]

function FeaturesSection() {
  return (
    
    <section
      id="features"
      className="relative isolate overflow-hidden bg-transparent px-6 py-24 md:py-28"
    >

      {/* Ambient Blue and White Lighting */}

      <div className="mx-auto max-w-[1280px]">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#B9DCFF]/35 bg-[#DCEBFF]/[0.10] px-4 py-2 text-xs font-semibold tracking-[1.5px] text-[#B9DCFF] backdrop-blur-xl">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#A8D4FF] shadow-[0_0_12px_rgba(117,184,255,1)]" />
            PLATFORM FEATURES
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#F0F6FF] sm:text-4xl lg:text-5xl">
            Everything You Need for

            <span className="mt-2 block bg-gradient-to-r from-white via-[#B9DCFF] to-[#58A5FF] bg-clip-text text-transparent">
              Smarter Customer Support
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#C5D8EE]">
            A complete support management solution designed to
            simplify ticket handling, improve team productivity
            and deliver better customer experiences.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                className="group relative isolate overflow-hidden rounded-2xl border border-[#B9DCFF]/25 bg-gradient-to-br from-[#A8D4FF]/[0.16] via-[#426D9D]/[0.22] to-[#172E4B]/60 p-7 shadow-[0_10px_35px_rgba(0,0,0,0.20),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-[#A8D4FF]/60 hover:shadow-[0_18px_45px_rgba(40,123,255,0.22),0_0_35px_rgba(117,184,255,0.15)]"
              >

                {/* Card Ambient Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-[#75B8FF]/10 blur-[70px] transition-all duration-500 group-hover:bg-[#75B8FF]/35" />

                {/* Glass Reflection */}
                <div className="pointer-events-none absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />

                <div className="pointer-events-none absolute left-0 top-0 h-full w-px bg-gradient-to-b from-white/30 via-[#75B8FF]/10 to-transparent" />

                {/* Icon */}
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B9DCFF]/40 bg-gradient-to-br from-[#75B8FF]/30 to-[#287BFF]/15 shadow-[0_0_25px_rgba(75,155,255,0.12)] transition-all duration-500 group-hover:border-[#DCEBFF]/70 group-hover:bg-gradient-to-br group-hover:from-[#398BFF] group-hover:to-[#1763D8] group-hover:shadow-[0_0_30px_rgba(40,123,255,0.45)]">

                  <Icon
                    size={25}
                    strokeWidth={1.9}
                    className="text-[#C6E3FF] transition-colors duration-500 group-hover:text-white"
                  />

                </div>

                {/* Card Content */}
                <div className="relative mt-7 flex items-start justify-between gap-3">

                  <h3 className="text-lg font-bold leading-snug text-[#F0F6FF] transition-colors duration-300 group-hover:text-[#B9DCFF]">
                    {feature.title}
                  </h3>

                  <ArrowUpRight
                    size={19}
                    className="mt-1 shrink-0 text-[#A8C4E3] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                  />

                </div>

                <p className="relative mt-4 text-sm leading-7 text-[#C5D8EE]">
                  {feature.description}
                </p>

                {/* Blue Accent */}
                <div className="relative mt-7 h-[2px] w-10 rounded-full bg-gradient-to-r from-[#75B8FF] to-white shadow-[0_0_10px_rgba(117,184,255,0.45)] transition-all duration-500 group-hover:w-20" />

              </div>
            )
          })}

        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
