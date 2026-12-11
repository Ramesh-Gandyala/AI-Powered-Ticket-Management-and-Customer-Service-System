
import AgentSidebar from './AgentSidebar'
import AgentNavbar from './AgentNavbar'

function AgentLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#090A0D] text-white">

      {/* Sidebar */}
      <AgentSidebar />

      {/* Main Content */}
      <div className="ml-64 min-h-screen">

        {/* Navbar */}
        <AgentNavbar />

        {/* Page Content */}
        <main className="p-8">
          {children}
        </main>

      </div>
    </div>
  )
}

export default AgentLayout

