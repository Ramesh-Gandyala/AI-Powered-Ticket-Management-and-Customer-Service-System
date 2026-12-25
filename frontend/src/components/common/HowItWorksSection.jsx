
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
      className="relative isolate overflow-hidden bg-transparent px-6 py-24 md:py-28"
    >
      {/* Ambient Blue and White Lighting */}

      <div className="mx-auto max-w-[1280px]">

        {/* Section Heading */}
        <div className="mx-auto mb-20 max-w-2xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#B9DCFF]/35 bg-[#DCEBFF]/[0.12] px-4 py-2 text-xs font-semibold tracking-[1.5px] text-[#B9DCFF] shadow-[0_0_20px_rgba(117,184,255,0.10)] backdrop-blur-xl">
            <Sparkles size={14} className="text-[#75B8FF]" />
            SIMPLE WORKFLOW
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#F0F6FF] sm:text-4xl lg:text-5xl">
            Support Made

            <span className="mt-2 block bg-gradient-to-r from-white via-[#B9DCFF] to-[#58A5FF] bg-clip-text text-transparent">
              Simple & Intelligent
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#C5D8EE]">
            From submitting a query to getting it resolved,
            experience a smooth and transparent support journey.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid gap-7 md:grid-cols-2 lg:grid-cols-4">

          {/* Connecting Line */}
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-[44px] hidden h-px bg-gradient-to-r from-transparent via-[#75B8FF]/60 to-transparent lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <div
                key={step.number}
                className="group relative isolate overflow-hidden rounded-2xl border border-[#B9DCFF]/30 bg-gradient-to-br from-[#29476B]/95 via-[#1B3554]/95 to-[#122640]/95 p-7 shadow-[0_12px_35px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-[#A8D4FF]/65 hover:shadow-[0_18px_45px_rgba(40,123,255,0.25),0_0_30px_rgba(117,184,255,0.15)]"
              >

                {/* Card Reflection */}
                <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                {/* Card Ambient Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-[#75B8FF]/15 blur-[70px] transition-all duration-500 group-hover:bg-[#75B8FF]/35" />

                {/* Number and Icon */}
                <div className="relative z-10 mb-8 flex items-center justify-between">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B9DCFF]/45 bg-gradient-to-br from-[#75B8FF]/40 to-[#287BFF]/25 text-[#EAF4FF] shadow-[0_0_25px_rgba(75,155,255,0.18)] transition-all duration-500 group-hover:border-white/70 group-hover:from-[#398BFF] group-hover:to-[#1763D8] group-hover:shadow-[0_0_30px_rgba(40,123,255,0.45)]">
                    <Icon size={25} strokeWidth={1.9} />
                  </div>

                  <span className="text-3xl font-bold tracking-wider text-[#A8D4FF]/65 transition-colors duration-300 group-hover:text-white">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-[#F0F6FF] transition-colors duration-300 group-hover:text-[#B9DCFF]">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#C5D8EE]">
                  {step.description}
                </p>

                {/* Bottom Accent */}
                <div className="relative mt-7 flex items-center justify-between">
                  <div className="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#75B8FF] to-white shadow-[0_0_12px_rgba(117,184,255,0.45)] transition-all duration-500 group-hover:w-20" />

                  {index !== steps.length - 1 && (
                    <ArrowRight
                      size={17}
                      className="text-[#A8C4E3] transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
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
