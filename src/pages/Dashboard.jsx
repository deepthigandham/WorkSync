import { useEffect, useState } from 'react'
import { Users, ClipboardList, ChartNoAxesCombined, CheckCircle2, ArrowUpRight, RefreshCw } from 'lucide-react'
import { employeeApi, taskApi } from '../api'
import { asArray, getErrorMessage } from '../utils'
import StatCard from '../components/StatCard'

export default function Dashboard() {
  const [employees, setEmployees] = useState([])
  const [tasks, setTasks] = useState([])
  const [workloads, setWorkloads] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true); setError('')
    try {
      const [e, t, w] = await Promise.all([
        employeeApi.all(),
        taskApi.all(),
        employeeApi.dashboard().catch(() => ({ data: [] }))
      ])
      setEmployees(asArray(e.data)); setTasks(asArray(t.data)); setWorkloads(asArray(w.data))
    } catch (err) { setError(getErrorMessage(err)) }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  const completed = tasks.filter(t => (t.status || '').toUpperCase() === 'COMPLETED').length
  const active = tasks.filter(t => !['COMPLETED', 'CANCELLED'].includes((t.status || '').toUpperCase())).length
  const average = workloads.length ? Math.round(workloads.reduce((s, w) => s + Number(w.workloadPercentage || 0), 0) / workloads.length) : 0

  return <div className="page-stack">
    <section className="welcome-banner"><div><span className="banner-kicker">YOUR TEAM, IN SYNC</span><h2>Make work flow better.</h2><p>See team capacity, balance assignments and keep projects moving.</p></div><div className="banner-art"><ChartNoAxesCombined size={72} strokeWidth={1.2} /></div></section>
    <div className="section-title-row"><div><h2>Team overview</h2><p>Live summary from your employee and task records.</p></div><button className="button button-light" onClick={load}><RefreshCw size={16} /> Refresh</button></div>
    {error && <div className="alert alert-error">{error}</div>}
    <div className="stats-grid">
      <StatCard icon={Users} label="Total employees" value={loading ? '…' : employees.length} note="Registered team members" tone="tone-purple" />
      <StatCard icon={ClipboardList} label="Active tasks" value={loading ? '…' : active} note="Not yet completed or cancelled" tone="tone-peach" />
      <StatCard icon={ChartNoAxesCombined} label="Average workload" value={loading ? '…' : `${average}%`} note="Average team capacity used" tone="tone-green" />
      <StatCard icon={CheckCircle2} label="Completed tasks" value={loading ? '…' : completed} note="Successfully completed" tone="tone-pink" />
    </div>
    <div className="content-grid">
      <section className="panel"><div className="panel-heading"><div><h3>Employee workload</h3><p>Current capacity utilisation</p></div><span className="subtle-tag">LIVE DATA</span></div>
        {workloads.length ? workloads.map(w => <div className="workload-line" key={w.employeeId}><div className="workload-person"><span className="person-avatar">{(w.employeeName || 'E').split(' ').map(x => x[0]).slice(0,2).join('')}</span><div><b>{w.employeeName}</b><small>{w.workloadStatus || 'Workload'}</small></div></div><div className="meter-wrap"><div className="meter"><span style={{ width: `${Math.min(100, Math.max(0, Number(w.workloadPercentage || 0)))}%` }} /></div><b>{Math.round(Number(w.workloadPercentage || 0))}%</b></div></div>) : <div className="empty-state">{loading ? 'Loading workload…' : 'No workload data available yet.'}</div>}
      </section>
      <section className="panel"><div className="panel-heading"><div><h3>Recent tasks</h3><p>Latest tasks in your workspace</p></div><ArrowUpRight size={18} /></div>
        {tasks.slice(0,5).map(t => <div className="recent-task" key={t.id}><div><b>{t.title}</b><small>{t.assignedEmployee?.name || 'Unassigned'} · {t.priority || 'Normal'}</small></div><span className={`status-pill ${String(t.status || 'TODO').toLowerCase()}`}>{t.status || 'TODO'}</span></div>)}
        {!tasks.length && <div className="empty-state">{loading ? 'Loading tasks…' : 'No tasks found.'}</div>}
      </section>
    </div>
  </div>
}