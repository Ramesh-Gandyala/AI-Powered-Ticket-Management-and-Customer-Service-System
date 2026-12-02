
import {
  UserPlus,
  MessageSquareText,
  TicketCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Create Your Account',
    description:
      'Register securely and access your personalized customer support workspace.',
  },
  {
    number: '02',
    icon: MessageSquareText,
    title: 'Submit Your Query',
    description:
      'Describe your issue and let our intelligent support system organize your request.',
  },
  {
    number: '03',
    icon: TicketCheck,
    title: 'Track Your Ticket',
    description:
      'Follow ticket progress, receive updates and communicate with support agents.',
  },
  {
    number: '04',
    icon: CheckCircle2,
    title: 'Get Your Resolution',
    description:
      'Receive solutions, confirm resolution and enjoy a smoother support experience.',
  },
]

function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden bg-[#0D0E13] px-6 py-24 md:py-28"
    >
      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#D4AF5A]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#C0C5CE]/[0.05] blur-[120px]" />

      <div className="mx-auto max-w-[1280px]">

        {/* Section Heading */}
        <div className="mx-auto mb-20 max-w-2xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF5A]/30 bg-[#D4AF5A]/[0.07] px-4 py-2 text-xs font-semibold tracking-[1.5px] text-[#E8CC83]">
            <Sparkles size={14} />
            SIMPLE WORKFLOW
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-5xl">
            Support Made
            <span className="mt-2 block bg-gradient-to-r from-[#F0DDAA] via-[#D4AF5A] to-[#A88743] bg-clip-text text-transparent">
              Simple & Intelligent
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#AEB2BC]">
            From submitting a query to getting it resolved,
            experience a smooth and transparent support journey.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid gap-7 md:grid-cols-2 lg:grid-cols-4">

          {/* Connecting Line - Desktop */}
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-[44px] hidden h-px bg-gradient-to-r from-transparent via-[#D4AF5A]/50 to-transparent lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <div
                key={step.number}
                className="group relative rounded-2xl border border-[#C0C5CE]/15 bg-gradient-to-br from-[#1C1F27]/90 to-[#111318]/95 p-7 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF5A]/45 hover:shadow-[0_18px_45px_rgba(0,0,0,0.4),0_0_25px_rgba(212,175,90,0.08)]"
              >

                {/* Number and Icon */}
                <div className="relative z-10 mb-8 flex items-center justify-between">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF5A]/40 bg-gradient-to-br from-[#D4AF5A] to-[#A88743] text-[#111111] shadow-[0_0_22px_rgba(212,175,90,0.15)] transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(212,175,90,0.4)]">
                    <Icon size={25} strokeWidth={1.9} />
                  </div>

                  <span className="text-3xl font-bold tracking-wider text-[#D4AF5A]/35 transition-colors duration-300 group-hover:text-[#E8CC83]">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-[#F0F0F0] transition-colors duration-300 group-hover:text-[#E8CC83]">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#AEB2BC]">
                  {step.description}
                </p>

                {/* Bottom Accent */}
                <div className="mt-7 flex items-center justify-between">
                  <div className="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#D4AF5A] to-[#A88743] transition-all duration-500 group-hover:w-20" />

                  {index !== steps.length - 1 && (
                    <ArrowRight
                      size={17}
                      className="text-[#858995] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#D4AF5A]"
                    />
                  )}
                </div>

              </div>
            )
          })}

        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection
