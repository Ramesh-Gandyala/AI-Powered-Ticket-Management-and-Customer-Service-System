
import { useAuth } from '../../../../context/authContext/useAuth'
import { UserRound } from 'lucide-react'

function AgentNavbar() {
  const { user } = useAuth()

  const displayName =
    user?.username || user?.email || 'Agent'

  return (
    <header className="flex h-20 items-center justify-between border-b border-[#243A5C] bg-[#070F1D] px-8">

      <div>
        <h2 className="text-lg font-semibold text-white">
          Agent Workspace
        </h2>
        <p className="text-xs text-[#91A8C5]">
          Manage your assigned support activities
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium text-white">
            {displayName}
          </p>
          <p className="text-xs text-[#4B9DFF]">
            Support Agent
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#4B9DFF]/40 bg-[#4B9DFF]/10">
          <UserRound size={20} className="text-[#4B9DFF]" />
        </div>
      </div>

    </header>
  )
}

export default AgentNavbar
