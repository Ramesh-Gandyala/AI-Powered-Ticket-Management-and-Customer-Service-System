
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
      className="relative isolate overflow-hidden bg-[#090A0D] px-6 py-24 md:py-28"
    >
      {/* Background Lighting */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#D4AF5A]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#C0C5CE]/[0.05] blur-[120px]" />

      <div className="mx-auto max-w-[1280px]">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF5A]/30 bg-[#D4AF5A]/[0.07] px-4 py-2 text-xs font-semibold tracking-[1.5px] text-[#E8CC83]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF5A] shadow-[0_0_10px_rgba(212,175,90,0.8)]" />
            PLATFORM FEATURES
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-5xl">
            Everything You Need for
            <span className="mt-2 block bg-gradient-to-r from-[#F0DDAA] via-[#D4AF5A] to-[#A88743] bg-clip-text text-transparent">
              Smarter Customer Support
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#AEB2BC]">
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
                className="group relative overflow-hidden rounded-2xl border border-[#C0C5CE]/15 bg-gradient-to-br from-[#1C1F27]/90 to-[#111318]/95 p-7 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF5A]/45 hover:shadow-[0_18px_45px_rgba(0,0,0,0.45),0_0_25px_rgba(212,175,90,0.09)]"
              >

                {/* Card Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#D4AF5A]/0 blur-[70px] transition-all duration-500 group-hover:bg-[#D4AF5A]/15" />

                {/* Icon */}
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF5A]/25 bg-gradient-to-br from-[#D4AF5A]/20 to-[#A88743]/[0.05] transition-all duration-500 group-hover:border-[#E8CC83]/50 group-hover:bg-gradient-to-br group-hover:from-[#D4AF5A] group-hover:to-[#A88743] group-hover:shadow-[0_0_25px_rgba(212,175,90,0.2)]">
                  <Icon
                    size={25}
                    strokeWidth={1.9}
                    className="text-[#E8CC83] transition-colors duration-500 group-hover:text-[#111111]"
                  />
                </div>

                {/* Card Content */}
                <div className="relative mt-7 flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold leading-snug text-[#F0F0F0] transition-colors duration-300 group-hover:text-[#E8CC83]">
                    {feature.title}
                  </h3>

                  <ArrowUpRight
                    size={19}
                    className="mt-1 shrink-0 text-[#858995] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#D4AF5A]"
                  />
                </div>

                <p className="relative mt-4 text-sm leading-7 text-[#AEB2BC]">
                  {feature.description}
                </p>

                {/* Gold Accent */}
                <div className="relative mt-7 h-[2px] w-10 rounded-full bg-gradient-to-r from-[#D4AF5A] to-[#A88743] transition-all duration-500 group-hover:w-20" />

              </div>
            )
          })}

        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
