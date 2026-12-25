
import {
  Headset,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Code,
  BriefcaseBusiness,
  Camera,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Features', path: '/#features' },
  { name: 'How It Works', path: '/#how-it-works' },
  { name: 'Login', path: '/login' },
]

const supportLinks = [
  { name: 'FAQs', path: '/faqs' },
  { name: 'Contact Us', path: '/contact' },
  { name: 'Get Started', path: '/register' },
]

function Footer() {
  const socialIcons = [Code, BriefcaseBusiness, Camera]

  return (
    <footer className="relative overflow-hidden border-t border-[#4B9DFF]/20 bg-[#050B16] px-6 pt-16">

      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-[#4B9DFF]/[0.05] blur-[110px]" />

      <div className="relative mx-auto max-w-[1280px]">

        {/* Main Footer */}
        <div className="grid gap-12 border-b border-[#BCD2F0]/10 pb-14 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#4B9DFF] to-[#1763D8] text-[#050B16] shadow-[0_0_20px_rgba(75,157,255,0.15)]">
                <Headset size={25} strokeWidth={2.2} />
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-wide text-[#9CCBFF]">
                  TMS
                </h2>

                <p className="text-[10px] font-medium tracking-[2px] text-[#91A8C5]">
                  SMART SUPPORT
                </p>
              </div>

            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-[#B4CBE5]">
              An intelligent ticket management and customer
              service platform designed to make support
              simpler, faster and more organized.
            </p>

            {/* Social Icons */}
            <div className="mt-7 flex items-center gap-3">

              {socialIcons.map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  aria-label={['Code', 'Business Network', 'Photography'][index]}
                  onClick={(event) => event.preventDefault()}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#BCD2F0]/15 bg-[#14243A] text-[#B4CBE5] transition-all duration-300 hover:-translate-y-1 hover:border-[#4B9DFF]/50 hover:text-[#9CCBFF] hover:shadow-[0_0_18px_rgba(75,157,255,0.1)]"
                >
                  <Icon size={17} />
                </a>
              ))}

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-7 text-sm font-bold tracking-wider text-[#F0F6FF]">
              QUICK LINKS
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-[#B4CBE5] transition-colors duration-300 hover:text-[#9CCBFF]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#4B9DFF]/50 transition-all group-hover:bg-[#9CCBFF]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-7 text-sm font-bold tracking-wider text-[#F0F6FF]">
              SUPPORT
            </h3>

            <ul className="space-y-4">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-[#B4CBE5] transition-colors duration-300 hover:text-[#9CCBFF]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#4B9DFF]/50 transition-all group-hover:bg-[#9CCBFF]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-sm font-bold tracking-wider text-[#F0F6FF]">
              GET IN TOUCH
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-1 shrink-0 text-[#4B9DFF]" />

                <div>
                  <p className="text-xs text-[#91A8C5]">Email</p>
                  <p className="mt-1 text-sm text-[#C1D2E8]">
                    py.developer.ramesh@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-1 shrink-0 text-[#4B9DFF]" />

                <div>
                  <p className="text-xs text-[#91A8C5]">Phone</p>
                  <p className="mt-1 text-sm text-[#C1D2E8]">
                    Contact support
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-[#4B9DFF]" />

                <div>
                  <p className="text-xs text-[#91A8C5]">Availability</p>
                  <p className="mt-1 text-sm text-[#C1D2E8]">
                    Online Support Platform
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 py-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-[#91A8C5]">
            © {new Date().getFullYear()} TMS. All rights reserved.
          </p>

          <p className="inline-flex items-center gap-2 text-xs text-[#91A8C5]">
            Crafted with
            <span className="text-[#4B9DFF]">✦</span>
            for intelligent customer support.
          </p>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
            className="group inline-flex items-center gap-2 text-xs font-semibold text-[#C1D2E8] transition-colors hover:text-[#9CCBFF]"
          >
            Back to top

            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </button>

        </div>

      </div>
    </footer>
  )
}

export default Footer
