
import { NavLink, useNavigate } from 'react-router-dom'
import {
  House,
  LayoutDashboard,
  MessageSquarePlus,
  MessagesSquare,
  Ticket,
  CircleHelp,
  Headset,
  LogOut,
  Bot,
} from 'lucide-react'

import { useAuth } from '../../../../context/authContext/useAuth'

const menuItems = [
  { name: 'Home', path: '/', icon: House },
  { name: 'Overview', path: '/customer/dashboard', icon: LayoutDashboard },
  { name: 'Raise a Query', path: '/customer/raise-query', icon: MessageSquarePlus },
  { name: 'My Queries', path: '/customer/queries', icon: MessagesSquare },
  { name: 'My Tickets', path: '/customer/tickets', icon: Ticket },
  { name: 'FAQs', path: '/customer/faqs', icon: CircleHelp },
]

function CustomerSidebar({
  isOpen = false,
  onClose = () => {},
  onUltronClick,
}) {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
    onClose()
  }

  return (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-[#243A5C] bg-[#070F1D] transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}
    >
      {/* Brand */}
      <div className="flex h-20 shrink-0 items-center gap-3 border-b border-[#243A5C] px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#4B9DFF]/40 bg-[#4B9DFF]/10">
          <Headset size={22} className="text-[#4B9DFF]" />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide text-[#4B9DFF]">
            TMS
          </h1>
          <p className="text-xs text-[#91A8C5]">
            Customer Portal
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#91A8C5]">
          Main Menu
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/' || item.path === '/customer/dashboard'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'border border-[#4B9DFF]/30 bg-[#4B9DFF]/10 text-[#9CCBFF] shadow-[0_0_15px_rgba(75,157,255,0.08)]'
                    : 'text-[#C1D2E8] hover:bg-[#14243A] hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </NavLink>
          )
        })}

        <button
          type="button"
          onClick={() => {
            onUltronClick()
            onClose()
          }}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#C1D2E8] transition-all duration-200 hover:bg-[#4B9DFF]/10 hover:text-[#9CCBFF]"
        >
          <Bot size={18} className="text-[#4B9DFF]" />
          <span>ULTRON AI</span>
        </button>
      </nav>

      {/* Logout */}
      <div className="shrink-0 border-t border-[#243A5C] px-4 py-4">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#C1D2E8] transition-all duration-200 hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={18} />
          Logout
        </button>

        <p className="mt-3 px-4 text-xs text-[#91A8C5]">
          TMS Customer Workspace
        </p>
      </div>
    </aside>
  )
}

export default CustomerSidebar
