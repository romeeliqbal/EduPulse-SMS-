export default function StatCard({ title, value, trend }) {
  return (
    <article className="surface stat-card">
      <p className="stat-card-title">{title}</p>
      <p className="stat-card-value">{value}</p>
      <p className="stat-card-trend">{trend}</p>
    </article>
  )
}
