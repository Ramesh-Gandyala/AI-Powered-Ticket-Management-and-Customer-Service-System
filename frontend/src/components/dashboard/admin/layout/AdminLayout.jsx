
import { useState } from 'react'

import AdminSidebar from './AdminSidebar'
import AdminNavbar from './AdminNavbar'
import UltronChatWidget from '../../../common/UltronChatWidget'

function AdminLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isUltronOpen, setIsUltronOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#090A0D] text-white">

      {/* Sidebar */}
      <AdminSidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        onUltronClick={() => setIsUltronOpen(true)}
      />

      {/* Main Content */}
      <div className="min-h-screen lg:ml-72">

        {/* Top Navbar */}
        <AdminNavbar
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8">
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

export default AdminLayout
