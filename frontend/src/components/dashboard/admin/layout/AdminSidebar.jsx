
import { useNavigate } from 'react-router-dom'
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
} from 'lucide-react'

const menuItems = [
  { name: 'Home', icon: Home },
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Tickets', icon: Ticket },
  { name: 'Customers', icon: Users },
  { name: 'Agents', icon: UserRoundCog },
  { name: 'FAQs', icon: MessageSquareText },
  { name: 'Reports & Analytics', icon: ChartNoAxesCombined },
  { name: 'Settings', icon: Settings },
]

function AdminSidebar() {
  const navigate = useNavigate()

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-72 flex-col border-r border-[#30333C] bg-[#0B0C10] px-5 py-6">

      {/* Brand */}
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#E8CC83] to-[#A88743] shadow-lg shadow-[#D4AF5A]/20">
          <Headset size={24} className="text-[#090A0D]" />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-wide text-white">
            TMS <span className="text-[#D4AF5A]">ADMIN</span>
          </h1>
          <p className="text-xs tracking-wider text-[#858995]">
            MANAGEMENT PANEL
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="mb-4 px-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#858995]">
          Main Menu
        </p>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <button
              key={item.name}
              onClick={() => {
                if (item.name === 'Home') navigate('/')
                if (item.name === 'Overview') navigate('/admin/dashboard')
                if (item.name === 'Tickets') navigate('/admin/tickets')
              }}
              className="group flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm font-medium text-[#B8BAC3] transition duration-300 hover:bg-[#1C1F27] hover:text-[#E8CC83]"
            >
              <Icon
                size={19}
                className="transition-colors group-hover:text-[#D4AF5A]"
              />
              <span>{item.name}</span>
            </button>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-[#30333C] pt-5">
        <button className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium text-[#B8BAC3] transition duration-300 hover:bg-red-500/10 hover:text-red-400">
          <LogOut size={19} />
          Logout
        </button>
      </div>

    </aside>
  )
}

export default AdminSidebar
