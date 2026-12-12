
import {
  Bell,
  ChevronDown,
  UserRound,
  Menu,
} from 'lucide-react'

import { useAuth } from '../../../../context/authContext/AuthContext'
import AdminGlobalSearch from './AdminGlobalSearch'

function AdminNavbar({ onMenuClick }) {
  const { user } = useAuth()

  const adminName = user
    ? `${user.first_name || ''} ${user.last_name || ''}`.trim() ||
      user.username ||
      'Administrator'
    : 'Administrator'

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-3 border-b border-[#30333C] bg-[#090A0D]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">

      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">

        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="shrink-0 rounded-xl border border-[#30333C] bg-[#14161C] p-2.5 text-[#B8BAC3] transition hover:border-[#D4AF5A]/50 hover:text-[#D4AF5A] lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={21} />
        </button>

        {/* Page Title */}
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-white sm:text-xl">
            Admin Dashboard
          </h2>

          <p className="mt-1 hidden text-xs text-[#858995] sm:block">
            Manage your support system
          </p>
        </div>

      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4 lg:gap-6">

        {/* Global Admin Search */}
        <div className="w-28 sm:w-56 lg:w-64">
          <AdminGlobalSearch />
        </div>

        {/* Notifications */}
        <button
          className="relative shrink-0 rounded-xl border border-[#30333C] bg-[#14161C] p-2.5 text-[#B8BAC3] transition hover:border-[#D4AF5A]/50 hover:text-[#D4AF5A] sm:p-3"
          aria-label="Notifications"
        >
          <Bell size={19} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#D4AF5A]" />
        </button>

        {/* Admin Profile */}
        <div className="flex shrink-0 items-center gap-2 border-l border-[#30333C] pl-3 sm:gap-3 sm:pl-5">

          {user?.picture ? (
            <img
              src={user.picture}
              alt="Admin profile"
              className="h-9 w-9 rounded-full border border-[#D4AF5A]/50 object-cover sm:h-10 sm:w-10"
            />
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF5A]/40 bg-[#1C1F27] sm:h-10 sm:w-10">
              <UserRound size={19} className="text-[#D4AF5A]" />
            </div>
          )}

          <div className="hidden min-w-0 sm:block">
            <p className="max-w-32 truncate text-sm font-semibold text-white">
              {adminName}
            </p>

            <p className="text-xs text-[#858995]">
              {user?.role || 'Administrator'}
            </p>
          </div>

          <ChevronDown
            size={16}
            className="hidden text-[#858995] sm:block"
          />

        </div>

      </div>
    </header>
  )
}

export default AdminNavbar
