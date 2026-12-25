
import { Bell, UserRound, Menu } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../../context/authContext/useAuth'

function CustomerNavbar({ onMenuClick }) {
  const { user } = useAuth()
  const navigate = useNavigate()

  const displayName =
    user?.first_name ||
    user?.username ||
    user?.email ||
    'Customer'

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#243A5C] bg-[#050B16]/95 px-4 backdrop-blur-xl sm:px-6 lg:px-8">

      {/* Left Section */}
      <div className="flex items-center gap-3">

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg border border-[#243A5C] bg-[#0F1C31] p-2 text-[#C1D2E8] transition hover:border-[#4B9DFF]/50 hover:text-[#4B9DFF] lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={21} />
        </button>

        <div>
          <h2 className="text-base font-semibold text-white sm:text-lg">
            Customer Workspace
          </h2>

          <p className="hidden text-xs text-[#91A8C5] sm:block">
            Manage your support requests and tickets
          </p>
        </div>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 sm:gap-5">

        {/* Notifications */}
        <button
          type="button"
          onClick={() => navigate('/customer/notifications')}
          className="relative rounded-xl border border-[#243A5C] bg-[#0F1C31] p-2.5 text-[#C1D2E8] transition hover:border-[#4B9DFF]/50 hover:text-[#4B9DFF]"
          aria-label="View notifications"
          title="Notifications"
        >
          <Bell size={19} />
        </button>

        {/* Customer Profile */}
        <div className="flex items-center gap-2 border-l border-[#243A5C] pl-3 sm:gap-3 sm:pl-5">

          <div className="hidden text-right sm:block">
            <p className="max-w-36 truncate text-sm font-semibold text-white">
              {displayName}
            </p>

            <p className="text-xs text-[#4B9DFF]">
              Customer
            </p>
          </div>

          {user?.picture ? (
            <img
              src={user.picture}
              alt="Customer profile"
              className="h-9 w-9 rounded-full border border-[#4B9DFF]/40 object-cover sm:h-10 sm:w-10"
            />
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4B9DFF]/40 bg-[#4B9DFF]/10 sm:h-10 sm:w-10">
              <UserRound size={19} className="text-[#4B9DFF]" />
            </div>
          )}

        </div>

      </div>
    </header>
  )
}

export default CustomerNavbar
