
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Home,
  LayoutDashboard,
  Ticket,
  Users,
  UserRoundCog,
  MessageSquareText,
  ChartNoAxesCombined,
  Settings,
  Headset,
  LogOut,
  X,
  Bot,
} from 'lucide-react'

import { useAuth } from '../../../../context/authContext/useAuth'

const menuItems = [
  { name: 'Home', icon: Home, path: '/' },
  { name: 'Overview', icon: LayoutDashboard, path: '/admin/dashboard' },
  { name: 'Tickets', icon: Ticket, path: '/admin/tickets' },
  { name: 'Customers', icon: Users, path: '/admin/customers' },
  { name: 'Agents', icon: UserRoundCog, path: '/admin/agents' },
  { name: 'FAQs', icon: MessageSquareText, path: '/admin/faqs' },
  { name: 'Reports & Analytics', icon: ChartNoAxesCombined, path: '/admin/reports' },
  { name: 'Settings', icon: Settings, path: '/admin/settings' },
]

function AdminSidebar({ isSidebarOpen, setIsSidebarOpen, onUltronClick }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { logout } = useAuth()

  const handleNavigation = (path) => {
    navigate(path)
    setIsSidebarOpen(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-[#243A5C] bg-[#070F1D] px-5 py-6 transition-transform duration-300 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >

        {/* Brand */}
        <div className="mb-10 flex items-center justify-between gap-3 px-2">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#9CCBFF] to-[#1C6FE8] shadow-lg shadow-[#4B9DFF]/20">
              <Headset size={24} className="text-[#050B16]" />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide text-white">
                TMS <span className="text-[#4B9DFF]">ADMIN</span>
              </h1>

              <p className="text-xs tracking-wider text-[#91A8C5]">
                MANAGEMENT PANEL
              </p>
            </div>
          </div>

          {/* Mobile Close Button */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="rounded-lg p-2 text-[#C1D2E8] hover:bg-[#14243A] hover:text-[#9CCBFF] lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>

        </div>

        {/* Navigation Heading */}
        <div className="mb-4 px-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#91A8C5]">
            Main Menu
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto">

          {menuItems.map((item) => {
            const Icon = item.icon

            const isActive =
              location.pathname === item.path ||
              (item.path !== '/admin/dashboard' &&
                item.path !== '/' &&
                location.pathname.startsWith(`${item.path}/`))

            return (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.path)}
                className={`group flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm font-medium transition duration-300 ${
                  isActive
                    ? 'border border-[#4B9DFF]/20 bg-[#4B9DFF]/10 text-[#9CCBFF]'
                    : 'text-[#C1D2E8] hover:bg-[#14243A] hover:text-[#9CCBFF]'
                }`}
              >
                <Icon
                  size={19}
                  className={
                    isActive
                      ? 'text-[#4B9DFF]'
                      : 'transition-colors group-hover:text-[#4B9DFF]'
                  }
                />

                <span>{item.name}</span>
              </button>
            )
          })}
          <button
            type="button"
            onClick={() => {
              onUltronClick()
              setIsSidebarOpen(false)
            }}
            className="group flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm font-medium text-[#C1D2E8] transition duration-300 hover:bg-[#4B9DFF]/10 hover:text-[#9CCBFF]"
          >
            <Bot
              size={19}
              className="text-[#4B9DFF] transition-colors group-hover:text-[#9CCBFF]"
            />
            <span>ULTRON AI</span>
          </button>

        </nav>

        {/* Logout */}
        <div className="border-t border-[#243A5C] pt-5">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium text-[#C1D2E8] transition duration-300 hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>

      </aside>
    </>
  )
}

export default AdminSidebar
