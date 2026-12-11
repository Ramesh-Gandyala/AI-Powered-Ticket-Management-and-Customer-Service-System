
import { useAuth } from '../../../../context/authContext/AuthContext'
import { UserRound } from 'lucide-react'

function AgentNavbar() {
  const { user } = useAuth()

  const displayName =
    user?.username || user?.email || 'Agent'

  return (
    <header className="flex h-20 items-center justify-between border-b border-[#30333C] bg-[#0B0C10] px-8">

      <div>
        <h2 className="text-lg font-semibold text-white">
          Agent Workspace
        </h2>
        <p className="text-xs text-[#858995]">
          Manage your assigned support activities
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium text-white">
            {displayName}
          </p>
          <p className="text-xs text-[#D4AF5A]">
            Support Agent
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF5A]/40 bg-[#D4AF5A]/10">
          <UserRound size={20} className="text-[#D4AF5A]" />
        </div>
      </div>

    </header>
  )
}

export default AgentNavbar
