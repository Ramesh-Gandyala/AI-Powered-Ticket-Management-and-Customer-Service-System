import { useState } from 'react'

import AgentSidebar from './AgentSidebar'
import AgentNavbar from './AgentNavbar'

import UltronChatWidget from '../../../common/UltronChatWidget'

function AgentLayout({ children }) {
  const [isUltronOpen, setIsUltronOpen] = useState(false)
  return (
    <div className="min-h-screen bg-[#090A0D] text-white">

      {/* Sidebar */}
      <AgentSidebar
        onUltronClick={() => setIsUltronOpen(true)}
      />

      {/* Main Content */}
      <div className="ml-64 min-h-screen">

        {/* Navbar */}
        <AgentNavbar />

        {/* Page Content */}
        <main className="p-8">
          {children}
        </main>

      </div>

      <UltronChatWidget
        isOpen={isUltronOpen}
        onClose={() => setIsUltronOpen(false)}
      />

    </div>
  )
}

export default AgentLayout

