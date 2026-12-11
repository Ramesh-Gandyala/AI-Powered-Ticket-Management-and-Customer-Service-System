import { Bell, Search, ChevronDown, UserRound } from 'lucide-react'
import { useAuth } from '../../../../context/authContext/AuthContext'

function AdminNavbar() {
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#30333C] bg-[#090A0D]/90 px-8 backdrop-blur-xl">

      {/* Page Title */}
      <div>
        <h2 className="text-xl font-semibold text-white">
          Admin Dashboard
        </h2>

        <p className="mt-1 text-xs text-[#858995]">
          Manage your support system
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">

        {/* Search */}
        <button
          className="rounded-xl border border-[#30333C] bg-[#14161C] p-3 text-[#B8BAC3] transition hover:border-[#D4AF5A]/50 hover:text-[#D4AF5A]"
          aria-label="Search"
        >
          <Search size={19} />
        </button>

        {/* Notifications */}
        <button
          className="relative rounded-xl border border-[#30333C] bg-[#14161C] p-3 text-[#B8BAC3] transition hover:border-[#D4AF5A]/50 hover:text-[#D4AF5A]"
          aria-label="Notifications"
        >
          <Bell size={19} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#D4AF5A]" />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 border-l border-[#30333C] pl-6">

          {user?.picture ? (
            <img
              src={user.picture}
              alt="Admin profile"
              className="h-10 w-10 rounded-full border border-[#D4AF5A]/50 object-cover"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF5A]/40 bg-[#1C1F27]">
              <UserRound size={20} className="text-[#D4AF5A]" />
            </div>
          )}

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-white">
              {user?.first_name || 'Administrator'}
            </p>

            <p className="text-xs text-[#858995]">
              Administrator
            </p>
          </div>

          <ChevronDown size={16} className="text-[#858995]" />

        </div>
      </div>
    </header>
  )
}

export default AdminNavbar