
import { Outlet } from 'react-router-dom'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/navigation/Footer'

function PublicLayout() {
  return (
    <div className="min-h-screen bg-[#0B0C10]">
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default PublicLayout
