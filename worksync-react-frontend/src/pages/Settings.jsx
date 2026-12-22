import { useEffect, useState } from 'react'
import { Server, Wifi, WifiOff, ExternalLink } from 'lucide-react'
import { API_BASE_URL, employeeApi } from '../api'
import { getErrorMessage } from '../utils'

export default function Settings() {
  const [status, setStatus] = useState('Checking…')
  const [error, setError] = useState('')
  async function check() {
    setStatus('Checking…'); setError('')
    try { await employeeApi.all(); setStatus('Connected') }
    catch (e) { setStatus('Not connected'); setError(getErrorMessage(e)) }
  }
  useEffect(() => { check() }, [])
  return <div className="page-stack">
    <div className="page-heading"><div><h2>Settings</h2><p>Application configuration and backend connection.</p></div></div>
    <section className="panel settings-panel"><div className="settings-icon"><Server size={23} /></div><div className="settings-copy"><h3>Backend API connection</h3><p>WorkSync communicates with your Spring Boot application.</p><div className="config-row"><span>API base URL</span><b>{API_BASE_URL}</b></div><div className="config-row"><span>Connection status</span><b className={status === 'Connected' ? 'text-success' : 'text-warning'}>{status === 'Connected' ? <Wifi size={16} /> : <WifiOff size={16} />} {status}</b></div>{error && <div className="alert alert-error">{error}</div>}<button className="button button-primary" onClick={check}>Test connection</button></div></section>
    <section className="panel info-panel"><h3>About WorkSync</h3><p>Smart Employee Workload Balancing System</p><p>Frontend: React + Vite · Backend: Spring Boot · Database: MySQL</p><p>Auto-assignment and redistribution are triggered manually from the Tasks page. No WebSocket or AI/ML is required.</p><a href="http://localhost:8080/swagger-ui/index.html" target="_blank" rel="noreferrer">Open backend API documentation <ExternalLink size={14} /></a></section>
  </div>
}