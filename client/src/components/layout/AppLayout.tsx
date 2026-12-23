import { Outlet } from 'react-router-dom'
import { useNotes } from '../../hooks/useNotes'
import Header from './Header'
import Sidebar from './Sidebar'
import './AppLayout.css'

function AppLayout() {
  useNotes()

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-main">
        <Header />
        <div className="app-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AppLayout
