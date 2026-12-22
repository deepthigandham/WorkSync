import { useEffect, useMemo, useState } from 'react'
import { Plus, Search, Eye, Pencil, Trash2, Users, X } from 'lucide-react'
import { employeeApi } from '../api'
import { asArray, getErrorMessage } from '../utils'
import Modal from '../components/Modal'

const blank = { name: '', email: '', department: '', designation: '', weeklyCapacityHours: 40 }

export default function Employees() {
  const [employees, setEmployees] = useState([])
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(blank)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  async function load() {
    setError('')
    try { const res = await employeeApi.all(); setEmployees(asArray(res.data)) }
    catch (e) { setError(getErrorMessage(e)) }
  }
  useEffect(() => { load() }, [])

  const filtered = useMemo(() => employees.filter(e => `${e.name} ${e.email} ${e.department} ${e.designation}`.toLowerCase().includes(search.toLowerCase())), [employees, search])
  function openForm(employee = null) {
    setError(''); setNotice('')
    setForm(employee ? { name: employee.name || '', email: employee.email || '', department: employee.department || '', designation: employee.designation || '', weeklyCapacityHours: employee.weeklyCapacityHours ?? 40 } : blank)
    setModal(employee ? { type: 'edit', employee } : { type: 'add' })
  }
  async function save(e) {
    e.preventDefault(); setBusy(true); setError('')
    const payload = { ...form, weeklyCapacityHours: Number(form.weeklyCapacityHours) }
    try {
      if (modal.type === 'edit') await employeeApi.update(modal.employee.id, payload)
      else await employeeApi.create(payload)
      setModal(null); setNotice(modal.type === 'edit' ? 'Employee updated.' : 'Employee added.'); await load()
    } catch (err) { setError(getErrorMessage(err)) }
    finally { setBusy(false) }
  }
  async function remove(employee) {
    if (!window.confirm(`Delete ${employee.name}? This cannot be undone.`)) return
    setError(''); setNotice('')
    try { await employeeApi.remove(employee.id); setNotice('Employee deleted.'); await load() }
    catch (e) { setError(getErrorMessage(e)) }
  }

  return <div className="page-stack">
    <div className="page-heading"><div><h2>Employee management</h2><p>Manage your team members and their weekly capacity.</p></div><button className="button button-primary" onClick={() => openForm()}><Plus size={17} /> Add employee</button></div>
    {error && <div className="alert alert-error">{error}</div>}{notice && <div className="alert alert-success">{notice}</div>}
    <section className="panel">
      <div className="table-toolbar"><label className="search-field"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email or department…" /></label><span className="count-label"><Users size={16} /> {filtered.length} employees</span></div>
      <div className="table-scroll"><table><thead><tr><th>Employee</th><th>Department</th><th>Designation</th><th>Weekly capacity</th><th className="align-right">Actions</th></tr></thead>
        <tbody>{filtered.map(emp => <tr key={emp.id}><td><div className="table-person"><span className="person-avatar">{(emp.name || 'E').split(' ').map(x => x[0]).slice(0,2).join('')}</span><div><b>{emp.name}</b><small>{emp.email}</small></div></div></td><td>{emp.department || '—'}</td><td>{emp.designation || '—'}</td><td><b>{emp.weeklyCapacityHours ?? '—'} hrs</b></td><td><div className="row-actions"><button title="View" onClick={() => setModal({ type: 'view', employee: emp })}><Eye size={16} /></button><button title="Edit" onClick={() => openForm(emp)}><Pencil size={16} /></button><button title="Delete" className="danger-icon" onClick={() => remove(emp)}><Trash2 size={16} /></button></div></td></tr>)}</tbody>
      </table></div>
      {!filtered.length && <div className="empty-state">{search ? 'No employees match your search.' : 'No employees found. Add your first employee.'}</div>}
    </section>
    {modal?.type === 'view' && <Modal title="Employee details" onClose={() => setModal(null)}><div className="detail-list">{Object.entries({ Name: modal.employee.name, Email: modal.employee.email, Department: modal.employee.department, Designation: modal.employee.designation, 'Weekly capacity': `${modal.employee.weeklyCapacityHours} hours`, ID: modal.employee.id }).map(([k,v]) => <div key={k}><span>{k}</span><b>{v ?? '—'}</b></div>)}</div><div className="modal-actions"><button className="button button-light" onClick={() => setModal(null)}>Close</button></div></Modal>}
    {(modal?.type === 'add' || modal?.type === 'edit') && <Modal title={modal.type === 'add' ? 'Add employee' : 'Edit employee'} onClose={() => setModal(null)}>
      <form onSubmit={save} className="form-grid">
        <label>Full name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="e.g. Rahul Kumar" /></label>
        <label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="name@example.com" /></label>
        <label>Department<input required value={form.department} onChange={e => setForm({...form, department:e.target.value})} placeholder="e.g. IT" /></label>
        <label>Designation<input required value={form.designation} onChange={e => setForm({...form, designation:e.target.value})} placeholder="e.g. Developer" /></label>
        <label className="full-field">Weekly capacity (hours)<input required type="number" min="1" step="0.5" value={form.weeklyCapacityHours} onChange={e => setForm({...form, weeklyCapacityHours:e.target.value})} /></label>
        {error && <p className="form-error full-field">{error}</p>}
        <div className="modal-actions full-field"><button type="button" className="button button-light" onClick={() => setModal(null)}>Cancel</button><button disabled={busy} className="button button-primary">{busy ? 'Saving…' : 'Save employee'}</button></div>
      </form>
    </Modal>}
  </div>
}