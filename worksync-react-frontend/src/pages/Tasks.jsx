import { useEffect, useMemo, useState } from 'react'
import { Plus, Search, Pencil, Trash2, Zap, ArrowLeftRight, RefreshCw } from 'lucide-react'
import { employeeApi, taskApi } from '../api'
import { asArray, formatDate, getErrorMessage } from '../utils'
import Modal from '../components/Modal'

const blank = { title: '', description: '', estimatedHours: 4, priority: 'MEDIUM', status: 'TODO', deadline: '', assignedEmployeeId: '' }

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  const [employees, setEmployees] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(blank)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  async function load() {
    setError('')
    try {
      const [t,e] = await Promise.all([taskApi.all(), employeeApi.all()])
      setTasks(asArray(t.data)); setEmployees(asArray(e.data))
    } catch (err) { setError(getErrorMessage(err)) }
  }
  useEffect(() => { load() }, [])
  const filtered = useMemo(() => tasks.filter(t => (filter === 'ALL' || t.status === filter) && `${t.title} ${t.description} ${t.assignedEmployee?.name || ''}`.toLowerCase().includes(search.toLowerCase())), [tasks, search, filter])

  function openForm(task = null) {
    setError('')
    setForm(task ? { title: task.title || '', description: task.description || '', estimatedHours: task.estimatedHours ?? 4, priority: task.priority || 'MEDIUM', status: task.status || 'TODO', deadline: task.deadline || '', assignedEmployeeId: task.assignedEmployee?.id || '' } : blank)
    setModal(task ? { type: 'edit', task } : { type: 'add' })
  }
  async function save(e) {
    e.preventDefault(); setBusy(true); setError('')
    const payload = { title: form.title, description: form.description, estimatedHours: Number(form.estimatedHours), priority: form.priority, status: form.status, deadline: form.deadline, assignedEmployee: form.assignedEmployeeId ? { id: Number(form.assignedEmployeeId) } : null }
    try {
      if (modal.type === 'edit') await taskApi.update(modal.task.id, payload)
      else await taskApi.create(payload)
      setModal(null); setNotice('Task saved successfully.'); await load()
    } catch (err) { setError(getErrorMessage(err)) }
    finally { setBusy(false) }
  }
  async function act(fn, success) {
    setError(''); setNotice('')
    try { const result = await fn(); if (result?.data?.message) setNotice(result.data.message); else setNotice(success); await load() }
    catch (err) { setError(getErrorMessage(err)) }
  }
  async function updateStatus(task, status) { await act(() => taskApi.updateStatus(task.id, status), `Task status changed to ${status}.`) }
  async function remove(task) {
    if (!window.confirm(`Delete task "${task.title}"?`)) return
    await act(() => taskApi.remove(task.id), 'Task deleted.')
  }

  return <div className="page-stack">
    <div className="page-heading"><div><h2>Task management</h2><p>Create tasks, assign employees and monitor progress.</p></div><button className="button button-primary" onClick={() => openForm()}><Plus size={17} /> Create task</button></div>
    {error && <div className="alert alert-error">{error}</div>}{notice && <div className="alert alert-success">{notice}</div>}
    <div className="task-actions-bar"><label className="search-field"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks…" /></label><select value={filter} onChange={e => setFilter(e.target.value)}><option value="ALL">All statuses</option><option value="TODO">To do</option><option value="IN_PROGRESS">In progress</option><option value="COMPLETED">Completed</option><option value="CANCELLED">Cancelled</option></select><button className="button button-light" onClick={() => act(() => taskApi.autoAssign(), 'Auto-assignment completed.')}><Zap size={16} /> Auto-assign</button><button className="button button-light" onClick={load}><RefreshCw size={16} /></button></div>
    <section className="panel"><div className="table-scroll"><table><thead><tr><th>Task</th><th>Assigned employee</th><th>Priority</th><th>Hours</th><th>Deadline</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      {filtered.map(t => <tr key={t.id}><td><b>{t.title}</b><small className="cell-description">{t.description}</small></td><td>{t.assignedEmployee?.name || 'Unassigned'}</td><td><span className={`priority-pill ${String(t.priority || '').toLowerCase()}`}>{t.priority}</span></td><td>{t.estimatedHours}h</td><td>{formatDate(t.deadline)}</td><td><select className="status-select" value={t.status || 'TODO'} onChange={e => updateStatus(t,e.target.value)}><option value="TODO">To do</option><option value="IN_PROGRESS">In progress</option><option value="COMPLETED">Completed</option><option value="CANCELLED">Cancelled</option></select></td><td><div className="row-actions"><button title="Edit" onClick={() => openForm(t)}><Pencil size={16} /></button><button title="Redistribute" onClick={() => act(() => taskApi.redistribute(t.id), 'Task redistribution completed.')}><ArrowLeftRight size={16} /></button><button title="Delete" className="danger-icon" onClick={() => remove(t)}><Trash2 size={16} /></button></div></td></tr>)}
    </tbody></table></div>{!filtered.length && <div className="empty-state">No tasks found.</div>}</section>
    {modal && <Modal title={modal.type === 'add' ? 'Create task' : 'Edit task'} onClose={() => setModal(null)} wide><form onSubmit={save} className="form-grid">
      <label>Task title<input required value={form.title} onChange={e => setForm({...form,title:e.target.value})} /></label>
      <label>Assign employee<select value={form.assignedEmployeeId} onChange={e => setForm({...form,assignedEmployeeId:e.target.value})}><option value="">Unassigned</option>{employees.map(emp => <option key={emp.id} value={emp.id}>{emp.name}</option>)}</select></label>
      <label className="full-field">Description<textarea rows="3" value={form.description} onChange={e => setForm({...form,description:e.target.value})} /></label>
      <label>Estimated hours<input type="number" min="0.5" step="0.5" required value={form.estimatedHours} onChange={e => setForm({...form,estimatedHours:e.target.value})} /></label>
      <label>Deadline<input type="date" required value={form.deadline} onChange={e => setForm({...form,deadline:e.target.value})} /></label>
      <label>Priority<select value={form.priority} onChange={e => setForm({...form,priority:e.target.value})}><option>LOW</option><option>MEDIUM</option><option>HIGH</option></select></label>
      <label>Status<select value={form.status} onChange={e => setForm({...form,status:e.target.value})}><option>TODO</option><option>IN_PROGRESS</option><option>COMPLETED</option><option>CANCELLED</option></select></label>
      {error && <p className="form-error full-field">{error}</p>}
      <div className="modal-actions full-field"><button type="button" className="button button-light" onClick={() => setModal(null)}>Cancel</button><button disabled={busy} className="button button-primary">{busy ? 'Saving…' : 'Save task'}</button></div>
    </form></Modal>}
  </div>
}