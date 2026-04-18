export default function StatCard({ label, value, note }) {
  return (
    <article className="stat-card fade-in">
      <p className="section-kicker">{label}</p>
      <p className="stat-value">{value}</p>
      <p>{note}</p>
    </article>
  )
}
