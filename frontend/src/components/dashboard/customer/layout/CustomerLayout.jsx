
import { useState } from 'react'

import CustomerSidebar from './CustomerSidebar'
import CustomerNavbar from './CustomerNavbar'
import UltronChatWidget from '../../../common/UltronChatWidget'

function CustomerLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isUltronOpen, setIsUltronOpen] = useState(false)

  const closeSidebar = () => {
    setIsSidebarOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#090A0D] text-white">

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <CustomerSidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
        onUltronClick={() => setIsUltronOpen(true)}
      />

      {/* Main Content */}
      <div className="min-h-screen lg:ml-64">

        {/* Navbar */}
        <CustomerNavbar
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

export default CustomerLayout

