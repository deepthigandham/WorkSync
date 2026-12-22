import { LayoutDashboard, Users, ClipboardList, ChartNoAxesCombined, Settings, Sparkles } from 'lucide-react'

const items = [
  ['Dashboard', LayoutDashboard],
  ['Employees', Users],
  ['Tasks', ClipboardList],
  ['Workload Reports', ChartNoAxesCombined],
  ['Settings', Settings]
]

export default function Sidebar({ active, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand-mark"><span><Sparkles size={20} /></span><div><b>WorkSync</b><small>TEAM WORKLOAD</small></div></div>
      <p className="nav-label">WORKSPACE</p>
      <nav>
        {items.map(([name, Icon]) => (
          <button key={name} className={`nav-item ${active === name ? 'active' : ''}`} onClick={() => onNavigate(name)}>
            <Icon size={19} /><span>{name}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-foot"><div className="online-dot" /> Team workspace <small>v1.0</small></div>
    </aside>
  )
}