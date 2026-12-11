
import AdminSidebar from './AdminSidebar'
import AdminNavbar from './AdminNavbar'

function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#090A0D] text-white">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="ml-72 min-h-screen">
        {/* Top Navbar */}
        <AdminNavbar />

        {/* Page Content */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
