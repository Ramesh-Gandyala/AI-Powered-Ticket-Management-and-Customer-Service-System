
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Headset, UserRound, ChevronDown, LogOut } from 'lucide-react'
import { useAuth } from '../../context/authContext/AuthContext'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuth()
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

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'About', href: '#about' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4AF5A]/20 bg-[#090A0D]/85 shadow-[0_5px_25px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4">

        {/* Logo */}
        <a href="#home" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF5A]/40 bg-gradient-to-br from-[#D4AF5A] to-[#8D713A] text-[#090A0D] shadow-[0_0_20px_rgba(212,175,90,0.18)] transition-all duration-300 group-hover:shadow-[0_0_28px_rgba(212,175,90,0.4)]">
            <Headset size={20} strokeWidth={2.2} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#E8CC83]">
              TMS
            </h1>
            <p className="text-[10px] font-medium tracking-[2px] text-[#AEB2BC]">
              SMART SUPPORT
            </p>
          </div>
        </a>
        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#B8BAC3] transition-all duration-300 hover:text-[#E8CC83]"
            >
              {link.name}
            </a>
          ))}

          {isAuthenticated && (
            <Link
              to={getDashboardPath()}
              className="text-sm font-medium text-[#B8BAC3] transition-all duration-300 hover:text-[#E8CC83]"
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
                className="flex items-center gap-3 rounded-xl p-2 transition-colors duration-300 hover:bg-[#D4AF5A]/[0.07]"
                aria-expanded={isProfileMenuOpen}
                aria-label="Open profile menu"
              >
              {/* Profile Picture */}
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-[#D4AF5A]/70 bg-[#1C1F27] shadow-[0_0_15px_rgba(212,175,90,0.12)]">
                {user?.picture ? (
                  <img
                    src={user.picture}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound size={20} className="text-[#E8CC83]" />
                )}
              </div>

              {/* Email */}
              <div className="max-w-[180px]">
                <p className="truncate text-sm font-semibold text-[#E8CC83]">
                  {user?.email || 'My Account'}
                </p>
                <p className="text-xs text-[#858995]">Signed in</p>
              </div>

              <ChevronDown size={16} className="text-[#B8BAC3]" />
              </button>
              {isProfileMenuOpen && (
                <div className="absolute right-0 top-full z-50 mt-3 w-48 overflow-hidden rounded-xl border border-[#D4AF5A]/25 bg-[#14161C] p-2 shadow-[0_10px_35px_rgba(0,0,0,0.55)]">
                  <button
                    type="button"
                    onClick={() => {
                      setIsProfileMenuOpen(false)
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[#D1D3D9] transition-colors hover:bg-[#D4AF5A]/10 hover:text-[#E8CC83]"
                  >
                    <UserRound size={17} />
                    Profile
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      logout()
                      setIsProfileMenuOpen(false)
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[#D1D3D9] transition-colors hover:bg-[#D4AF5A]/10 hover:text-[#E8CC83]"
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
                className="text-sm font-semibold text-[#D1D3D9] transition-colors duration-300 hover:text-[#E8CC83]"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-xl border border-[#E8CC83]/50 bg-gradient-to-r from-[#D4AF5A] to-[#B89143] px-6 py-3.5 text-sm font-bold text-[#111111] shadow-[0_4px_18px_rgba(212,175,90,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_7px_25px_rgba(212,175,90,0.35)]"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-lg border border-[#D4AF5A]/20 p-2 text-[#E8CC83] transition-colors hover:bg-[#D4AF5A]/10 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-[#D4AF5A]/20 bg-[#101116]/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-[#B8BAC3] transition-colors hover:text-[#E8CC83]"
              >
                {link.name}
              </a>
            ))}

            {isAuthenticated && (
              <Link
                to={getDashboardPath()}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-semibold text-[#E8CC83] transition-colors hover:text-white"
              >
                Dashboard
              </Link>
            )}

            {isAuthenticated && (
              <Link
                to={getDashboardPath()}
                className="text-sm font-semibold text-[#E8CC83] transition-all duration-300 hover:text-white"
              >
                Dashboard
              </Link>
            )}
            <div className="flex flex-col gap-4 border-t border-[#D4AF5A]/20 pt-4">
              {isAuthenticated ? (
                <>
                  {/* Mobile Profile Button */}
                  <button
                    type="button"
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="flex w-full items-center justify-between rounded-xl p-2 text-left transition-colors hover:bg-[#D4AF5A]/[0.07]"
                    aria-expanded={isProfileMenuOpen}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#D4AF5A]/70 bg-[#1C1F27]">
                        {user?.picture ? (
                          <img
                            src={user.picture}
                            alt="Profile"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <UserRound size={21} className="text-[#E8CC83]" />
                        )}
                      </div>

                      <span className="truncate text-sm font-semibold text-[#E8CC83]">
                        {user?.email || 'My Account'}
                      </span>
                    </div>

                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#B8BAC3] transition-transform ${
                        isProfileMenuOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Mobile Profile Dropdown */}
                  {isProfileMenuOpen && (
                    <div className="ml-3 rounded-xl border border-[#D4AF5A]/25 bg-[#14161C] p-2">
                      <button
                        type="button"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[#D1D3D9] hover:bg-[#D4AF5A]/10 hover:text-[#E8CC83]"
                      >
                        <UserRound size={17} />
                        Profile
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          logout()
                          setIsProfileMenuOpen(false)
                          setIsMenuOpen(false)
                        }}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[#D1D3D9] hover:bg-[#D4AF5A]/10 hover:text-[#E8CC83]"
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
                    className="text-sm font-semibold text-[#D1D3D9] hover:text-[#E8CC83]"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="rounded-xl bg-gradient-to-r from-[#D4AF5A] to-[#B89143] px-5 py-3 text-center text-sm font-bold text-[#111111]"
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
