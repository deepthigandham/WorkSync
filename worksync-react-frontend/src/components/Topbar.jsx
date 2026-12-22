import { Bell, Search } from 'lucide-react'

export default function Topbar({ title, onSearch }) {
  return (
    <header className="topbar">
      <div><p className="eyebrow">WORKSPACE / {title.toUpperCase()}</p><h1>{title === 'Dashboard' ? 'Dashboard Overview' : title}</h1></div>
      <div className="topbar-actions">
        <label className="global-search"><Search size={17} /><input placeholder="Search this page..." onChange={e => onSearch?.(e.target.value)} /></label>
        <button className="notification-button" title="Notifications"><Bell size={19} /><i /></button>
        <div className="profile-avatar">WS</div>
      </div>
    </header>
  )
}