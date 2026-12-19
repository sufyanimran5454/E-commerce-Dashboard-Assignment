export default function StatCard({ title, value, note, icon, color }) {
  return <article className="stat-card"><div className={`stat-icon ${color}`}>{icon}</div>
    <p>{title}</p><h2>{value}</h2><small className="positive">{note}</small></article>;
}