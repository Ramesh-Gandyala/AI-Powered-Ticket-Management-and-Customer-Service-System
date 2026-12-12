
import { NavLink, useNavigate } from 'react-router-dom'
import {
  House,
  LayoutDashboard,
  Ticket,
  MessageSquare,
  HelpCircle,
  Bell,
  UserRound,
  Settings,
  Headset,
  LogOut,
  Bot,
} from 'lucide-react'

import { useAuth } from '../../../../context/authContext/AuthContext'

const menuItems = [
  { name: 'Home', path: '/', icon: House },
  { name: 'Overview', path: '/agent/dashboard', icon: LayoutDashboard },
  { name: 'My Assigned Tickets', path: '/agent/tickets', icon: Ticket },
  { name: 'Pending Queries', path: '/agent/queries', icon: MessageSquare },
  { name: 'FAQs', path: '/agent/faqs', icon: HelpCircle },
  { name: 'Notifications', path: '/agent/notifications', icon: Bell },
  { name: 'Profile', path: '/agent/profile', icon: UserRound },
  { name: 'Settings', path: '/agent/settings', icon: Settings },
  
]

function AgentSidebar({ onUltronClick }) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-[#30333C] bg-[#0B0C10]">

      {/* Logo */}
      <div className="flex h-20 shrink-0 items-center gap-3 border-b border-[#30333C] px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF5A]/40 bg-[#D4AF5A]/10">
          <Headset size={22} className="text-[#D4AF5A]" />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide text-[#D4AF5A]">
            TMS
          </h1>
          <p className="text-xs text-[#858995]">
            Agent Panel
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-6">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/agent/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'border border-[#D4AF5A]/30 bg-[#D4AF5A]/10 text-[#E8CC83] shadow-[0_0_15px_rgba(212,175,90,0.08)]'
                    : 'text-[#B8BAC3] hover:bg-[#1C1F27] hover:text-white'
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
          onClick={onUltronClick}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#B8BAC3] transition-all duration-200 hover:bg-[#D4AF5A]/10 hover:text-[#E8CC83]"
        >
          <Bot size={18} className="text-[#D4AF5A]" />
          <span>ULTRON AI</span>
        </button>
      </nav>

      {/* Footer */}
      <div className="shrink-0 border-t border-[#30333C] px-4 py-4">

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          className="mb-4 flex w-full items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm font-medium text-red-400 transition-all duration-200 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>

        {/* Workspace */}
        <div className="border-t border-[#30333C] pt-4 px-2">
          <p className="text-xs text-[#858995]">
            TMS Agent Workspace
          </p>
        </div>

      </div>
    </aside>
  )
}

export default AgentSidebar
