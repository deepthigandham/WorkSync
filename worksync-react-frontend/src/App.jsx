import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Dashboard from './pages/Dashboard'
import Employees from './pages/Employees'
import Tasks from './pages/Tasks'
import Reports from './pages/Reports'
import Settings from './pages/Settings'

export default function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)
  function navigate(page) { setActivePage(page); setMobileOpen(false) }
  return <div className="app-shell">
    <div className={`sidebar-wrap ${mobileOpen ? 'mobile-open' : ''}`}><Sidebar active={activePage} onNavigate={navigate} /></div>
    {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}
    <main className="main-area">
      <div className="mobile-top"><button className="icon-button" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button><b>WorkSync</b></div>
      <Topbar title={activePage} />
      <div className="page-content">
        {activePage === 'Dashboard' && <Dashboard />}
        {activePage === 'Employees' && <Employees />}
        {activePage === 'Tasks' && <Tasks />}
        {activePage === 'Workload Reports' && <Reports />}
        {activePage === 'Settings' && <Settings />}
      </div>
      <footer className="app-footer">WorkSync <span>·</span> Employee Workload Management System</footer>
    </main>
  </div>
}