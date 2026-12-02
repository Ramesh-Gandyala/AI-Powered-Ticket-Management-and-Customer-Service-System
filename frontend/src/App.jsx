


import { BrowserRouter, Routes, Route } from 'react-router-dom'

import PublicLayout from './layouts/public/PublicLayout'
import Home from './pages/public/Home'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<PublicLayout />}>
          <Route
            index
            element={<Home />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
