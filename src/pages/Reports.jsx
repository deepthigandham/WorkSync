import { useEffect, useState } from 'react'
import { ChartNoAxesCombined, RefreshCw, Users, CheckCircle2, Clock3 } from 'lucide-react'
import { employeeApi } from '../api'
import { asArray, getErrorMessage } from '../utils'
import StatCard from '../components/StatCard'

export default function Reports() {
  const [reports, setReports] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  async function load() {
    setLoading(true); setError('')
    try { const res = await employeeApi.reports(); setReports(asArray(res.data)) }
    catch (e) { setError(getErrorMessage(e)) }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])
  const total = reports.reduce((s,r) => s + Number(r.totalTasks || 0), 0)
  const done = reports.reduce((s,r) => s + Number(r.completedTasks || 0), 0)
  const pending = reports.reduce((s,r) => s + Number(r.pendingTasks || 0), 0)
  return <div className="page-stack">
    <div className="page-heading"><div><h2>Workload reports</h2><p>Understand team capacity and task completion at a glance.</p></div><button className="button button-light" onClick={load}><RefreshCw size={16} /> Refresh</button></div>
    {error && <div className="alert alert-error">{error}</div>}
    <div className="stats-grid"><StatCard icon={Users} label="Team members" value={loading ? '…' : reports.length} note="Employees in this report" tone="tone-purple" /><StatCard icon={ChartNoAxesCombined} label="Total tasks" value={loading ? '…' : total} note="Assigned task records" tone="tone-peach" /><StatCard icon={CheckCircle2} label="Completed" value={loading ? '…' : done} note="Successfully completed" tone="tone-green" /><StatCard icon={Clock3} label="Pending" value={loading ? '…' : pending} note="Awaiting completion" tone="tone-pink" /></div>
    <section className="panel"><div className="panel-heading"><div><h3>Employee performance summary</h3><p>Workload and task completion by employee</p></div></div><div className="table-scroll"><table><thead><tr><th>Employee</th><th>Total tasks</th><th>Completed</th><th>Pending</th><th>Workload hours</th><th>Workload</th></tr></thead><tbody>
      {reports.map(r => <tr key={r.employeeId}><td><b>{r.employeeName}</b></td><td>{r.totalTasks}</td><td>{r.completedTasks}</td><td>{r.pendingTasks}</td><td>{r.totalWorkloadHours}h</td><td><div className="report-meter"><span className="meter"><i style={{width:`${Math.min(100,Number(r.workloadPercentage || 0))}%`}} /></span><b>{Math.round(Number(r.workloadPercentage || 0))}%</b></div></td></tr>)}
    </tbody></table></div>{!reports.length && <div className="empty-state">{loading ? 'Loading reports…' : 'No report data available.'}</div>}</section>
  </div>
}