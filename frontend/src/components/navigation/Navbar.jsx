
import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Menu,
  X,
  Headset,
  UserRound,
  ChevronDown,
  LogOut,
} from 'lucide-react'
import { useAuth } from '../../context/authContext/useAuth'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('#home')
  const [bubbleStyle, setBubbleStyle] = useState({})

  const desktopNavRef = useRef(null)
  const navLinkRefs = useRef({})

  const { user, isAuthenticated, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'About', href: '#about' },
  ]

  // Move the water bubble to the active navigation link
  useEffect(() => {
    const updateBubblePosition = () => {
      const activeLink = navLinkRefs.current[activeNav]

      if (!activeLink) return

      setBubbleStyle({
        left: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
      })
    }

    updateBubblePosition()

    window.addEventListener('resize', updateBubblePosition)

    return () => {
      window.removeEventListener('resize', updateBubblePosition)
    }
  }, [activeNav])

  // Handle section navigation
  const handleSectionClick = (event, href) => {
    event.preventDefault()

    setActiveNav(href)
    setIsMenuOpen(false)
    setIsProfileMenuOpen(false)

    const sectionId = href.replace('#', '')

    if (location.pathname !== '/') {
      navigate(`/${href}`)
      return
    }

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })

    if (location.hash !== href) {
      window.history.replaceState(null, '', href)
    }
  }

  // Handle navigation when returning from another route
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const sectionId = location.hash.replace('#', '')

      setActiveNav(location.hash)

      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      })
    } else if (location.pathname === '/') {
      setActiveNav('#home')
    }
  }, [location.pathname, location.hash])

  // Automatically move the water bubble while scrolling
  useEffect(() => {
    if (location.pathname !== '/') return

    const sectionIds = [
      'home',
      'features',
      'how-it-works',
      'about',
    ]

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter(
          (entry) => entry.isIntersecting
        )

        if (!visibleSections.length) return

        const currentSection = visibleSections.reduce(
          (closest, entry) => {
            const currentDistance = Math.abs(
              entry.boundingClientRect.top - window.innerHeight * 0.3
            )

            const closestDistance = Math.abs(
              closest.boundingClientRect.top - window.innerHeight * 0.3
            )

            return currentDistance < closestDistance
              ? entry
              : closest
          }
        )

        setActiveNav(`#${currentSection.target.id}`)
      },
      {
        root: null,
        rootMargin: '-25% 0px -65% 0px',
        threshold: 0,
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [location.pathname])

  // Dashboard routing based on user role
  const getDashboardPath = () => {
    switch (user?.role) {
      case 'ADMIN':
        return '/admin/dashboard'
      case 'AGENT':
        return '/agent/dashboard'
      case 'CUSTOMER':
        return '/customer/dashboard'
      default:
        return '/login'
    }
  }

  // Logout
  const handleLogout = () => {
    logout()
    setIsProfileMenuOpen(false)
    setIsMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.14] bg-[#0A1424]/55 shadow-[0_5px_25px_rgba(0,0,0,0.18)] backdrop-blur-xl">

      <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4">

        {/* Logo */}
        <a
          href="#home"
          onClick={(event) => handleSectionClick(event, '#home')}
          className="group flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-white/[0.06] text-[#EAF4FF] shadow-[0_0_20px_rgba(117,184,255,0.10)] transition-all duration-300 group-hover:border-[#75B8FF]/60 group-hover:shadow-[0_0_28px_rgba(117,184,255,0.22)]">
            <Headset size={20} strokeWidth={2.2} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#EAF4FF]">
              TMS
            </h1>
            <p className="text-[10px] font-medium tracking-[2px] text-[#AFC9E8]">
              SMART SUPPORT
            </p>
          </div>
        </a>

        {/* Desktop Navigation with Original Moving Water Bubble */}
        <div
          ref={desktopNavRef}
          className="relative hidden items-center gap-2 md:flex"
        >

          {/* Original Transparent Water Bubble */}
          <span
            className="pointer-events-none absolute top-1/2 z-0 h-[42px] -translate-y-1/2 overflow-hidden rounded-full border border-white/30 bg-transparent shadow-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              left: bubbleStyle.left ?? 0,
              width: bubbleStyle.width ?? 0,
              opacity: bubbleStyle.width ? 1 : 0,
            }}
          >
            {/* Glossy Reflection */}
            <span className="absolute left-[15%] top-[3px] h-[7px] w-[45%] rounded-full bg-white/90 blur-[1px]" />

            {/* Secondary Reflection */}
            <span className="absolute bottom-[3px] right-[18%] h-[3px] w-[25%] rounded-full bg-white/70 blur-[1px]" />
          </span>

          {navLinks.map((link) => (
            <a
              key={link.name}
              ref={(element) => {
                navLinkRefs.current[link.href] = element
              }}
              href={link.href}
              onClick={(event) => handleSectionClick(event, link.href)}
              className={`relative z-10 rounded-full px-4 py-3 text-sm font-medium transition-colors duration-500 ${
                activeNav === link.href
                  ? 'text-[#287BFF]'
                  : 'text-white hover:text-[#75B8FF]'
              }`}
            >
              {link.name}
            </a>
          ))}

          {isAuthenticated && (
            <Link
              to={getDashboardPath()}
              className="relative z-10 rounded-full px-4 py-3 text-sm font-medium text-white transition-colors duration-300 hover:text-[#75B8FF]"
            >
              Dashboard
            </Link>
          )}
        </div>

        {/* Desktop Authentication */}
        <div className="hidden items-center gap-5 md:flex">

          {isAuthenticated ? (
            <div className="relative">

              <button
                type="button"
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-3 rounded-xl border border-transparent p-2 transition-colors duration-300 hover:border-white/10 hover:bg-white/[0.04]"
                aria-expanded={isProfileMenuOpen}
                aria-label="Open profile menu"
              >
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/35 bg-white/[0.06]">
                  {user?.picture ? (
                    <img
                      src={user.picture}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <UserRound size={20} className="text-[#DCEBFF]" />
                  )}
                </div>

                <div className="max-w-[180px]">
                  <p className="truncate text-sm font-semibold text-[#EAF4FF]">
                    {user?.email || 'My Account'}
                  </p>
                  <p className="text-xs text-[#AFC9E8]">
                    Signed in
                  </p>
                </div>

                <ChevronDown size={16} className="text-[#C1D2E8]" />
              </button>

              {isProfileMenuOpen && (
                <div className="absolute right-0 top-full z-50 mt-3 w-48 overflow-hidden rounded-xl border border-white/15 bg-[#0D1B2D]/95 p-2 shadow-[0_10px_35px_rgba(0,0,0,0.35)] backdrop-blur-xl">

                  <button
                    type="button"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[#DCEBFF] transition-colors hover:bg-white/[0.06] hover:text-[#75B8FF]"
                  >
                    <UserRound size={17} />
                    Profile
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[#DCEBFF] transition-colors hover:bg-white/[0.06] hover:text-[#75B8FF]"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>

                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-semibold text-white transition-colors duration-300 hover:text-[#75B8FF]"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="border-0 bg-transparent px-6 py-3.5 text-sm font-bold text-[#EAF4FF] shadow-none transition-all duration-300 hover:-translate-y-0.5 hover:text-[#75B8FF]"
              >
                Sign up
              </Link>
            </>
          )}

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-lg border border-white/20 p-2 text-[#DCEBFF] transition-colors hover:bg-white/[0.06] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-white/10 bg-[#0A1424]/90 px-6 py-5 backdrop-blur-xl md:hidden">

          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(event) => handleSectionClick(event, link.href)}
                className={`rounded-full border px-4 py-3 text-sm font-medium transition-colors duration-500 ${
                  activeNav === link.href
                    ? 'border-white/30 bg-transparent text-[#287BFF]'
                    : 'border-transparent bg-transparent text-white hover:text-[#75B8FF]'
                }`}
              >
                {link.name}
              </a>
            ))}

            {isAuthenticated && (
              <Link
                to={getDashboardPath()}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-semibold text-white transition-colors hover:text-[#75B8FF]"
              >
                Dashboard
              </Link>
            )}

            <div className="flex flex-col gap-4 border-t border-white/10 pt-4">

              {isAuthenticated ? (
                <>
                  <button
                    type="button"
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="flex w-full items-center justify-between rounded-xl p-2 text-left transition-colors hover:bg-white/[0.05]"
                    aria-expanded={isProfileMenuOpen}
                  >
                    <div className="flex min-w-0 items-center gap-3">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/30 bg-white/[0.06]">
                        {user?.picture ? (
                          <img
                            src={user.picture}
                            alt="Profile"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <UserRound
                            size={21}
                            className="text-[#DCEBFF]"
                          />
                        )}
                      </div>

                      <span className="truncate text-sm font-semibold text-[#EAF4FF]">
                        {user?.email || 'My Account'}
                      </span>

                    </div>
eNav
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#C1D2E8] transition-transform ${
                        isProfileMenuOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isProfileMenuOpen && (
                    <div className="ml-3 rounded-xl border border-white/15 bg-[#0D1B2D]/95 p-2">

                      <button
                        type="button"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[#DCEBFF] hover:bg-white/[0.06] hover:text-[#75B8FF]"
                      >
                        <UserRound size={17} />
                        Profile
                      </button>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[#DCEBFF] hover:bg-white/[0.06] hover:text-[#75B8FF]"
                      >
                        <LogOut size={17} />
                        Logout
                      </button>

                    </div>
                  )}
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-semibold text-white hover:text-[#75B8FF]"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="rounded-xl border border-white/25 bg-white/[0.07] px-5 py-3 text-center text-sm font-bold text-[#EAF4FF] transition-colors hover:bg-white/[0.12]"
                  >
                    Get Started
                  </Link>
                </>
              )}

            </div>
          </div>
        </div>
      )}

    </header>
  )
}

export default Navbar
