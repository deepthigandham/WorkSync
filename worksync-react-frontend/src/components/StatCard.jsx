export default function StatCard({ icon: Icon, label, value, note, tone = 'purple' }) {
  return (
    <article className={`stat-card ${tone}`}>
      <div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={19} /></span></div>
      <strong>{value}</strong>
      <small>{note}</small>
    </article>
  )
}