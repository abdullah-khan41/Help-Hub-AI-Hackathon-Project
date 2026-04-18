import PageHeader from "../components/PageHeader"
import { useApp } from "../context/AppContext"

export default function LeaderboardPage() {
  const { leaderboard } = useApp()

  return (
    <section className="page-grid">
      <PageHeader title="Leaderboard" subtitle="Top helpers, points ranking, trust score, and badges." />

      <section className="card list-stack">
        {leaderboard.map((user, index) => (
          <article key={user.name} className="rank-item">
            <p className="rank">#{index + 1}</p>
            <div>
              <h3>{user.name}</h3>
              <p>{user.points} points • Trust {user.trustScore}%</p>
              <div className="tag-row">{user.badges.map((badge) => <span key={badge} className="tag">{badge}</span>)}</div>
            </div>
          </article>
        ))}
      </section>
    </section>
  )
}
