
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
    <footer className="relative overflow-hidden border-t border-[#D4AF5A]/20 bg-[#090A0D] px-6 pt-16">

      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-[#D4AF5A]/[0.05] blur-[110px]" />

      <div className="relative mx-auto max-w-[1280px]">

        {/* Main Footer */}
        <div className="grid gap-12 border-b border-[#C0C5CE]/10 pb-14 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#D4AF5A] to-[#8D713A] text-[#111111] shadow-[0_0_20px_rgba(212,175,90,0.15)]">
                <Headset size={25} strokeWidth={2.2} />
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-wide text-[#E8CC83]">
                  TMS
                </h2>

                <p className="text-[10px] font-medium tracking-[2px] text-[#858995]">
                  SMART SUPPORT
                </p>
              </div>

            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-[#AEB2BC]">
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
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C0C5CE]/15 bg-[#1C1F27] text-[#AEB2BC] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF5A]/50 hover:text-[#E8CC83] hover:shadow-[0_0_18px_rgba(212,175,90,0.1)]"
                >
                  <Icon size={17} />
                </a>
              ))}

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-7 text-sm font-bold tracking-wider text-[#F5F5F5]">
              QUICK LINKS
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-[#AEB2BC] transition-colors duration-300 hover:text-[#E8CC83]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#D4AF5A]/50 transition-all group-hover:bg-[#E8CC83]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-7 text-sm font-bold tracking-wider text-[#F5F5F5]">
              SUPPORT
            </h3>

            <ul className="space-y-4">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-[#AEB2BC] transition-colors duration-300 hover:text-[#E8CC83]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#D4AF5A]/50 transition-all group-hover:bg-[#E8CC83]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-sm font-bold tracking-wider text-[#F5F5F5]">
              GET IN TOUCH
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-1 shrink-0 text-[#D4AF5A]" />

                <div>
                  <p className="text-xs text-[#858995]">Email</p>
                  <p className="mt-1 text-sm text-[#B8BAC3]">
                    py.developer.ramesh@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-1 shrink-0 text-[#D4AF5A]" />

                <div>
                  <p className="text-xs text-[#858995]">Phone</p>
                  <p className="mt-1 text-sm text-[#B8BAC3]">
                    Contact support
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-[#D4AF5A]" />

                <div>
                  <p className="text-xs text-[#858995]">Availability</p>
                  <p className="mt-1 text-sm text-[#B8BAC3]">
                    Online Support Platform
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 py-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-[#858995]">
            © {new Date().getFullYear()} TMS. All rights reserved.
          </p>

          <p className="inline-flex items-center gap-2 text-xs text-[#858995]">
            Crafted with
            <span className="text-[#D4AF5A]">✦</span>
            for intelligent customer support.
          </p>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
            className="group inline-flex items-center gap-2 text-xs font-semibold text-[#B8BAC3] transition-colors hover:text-[#E8CC83]"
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
