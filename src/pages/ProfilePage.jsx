import PageHeader from "../components/PageHeader"
import { useApp } from "../context/AppContext"

export default function ProfilePage() {
  const { currentUser, requests, isAuthenticated } = useApp()

  const contributions = requests.filter((request) => request.helpers.includes(currentUser.name)).length
  const owned = requests.filter((request) => request.ownerName === currentUser.name).length

  return (
    <section className="page-grid">
      <PageHeader title="Profile" subtitle="Identity, skills, contributions, trust score and badges." />

      <section className="grid-2">
        <article className="panel stack">
          <p className="section-kicker">User Profile</p>
          <h2>{currentUser.name}</h2>
          <p>{currentUser.email}</p>
          <p>{currentUser.role} • {currentUser.location}</p>
          <p>{currentUser.bio}</p>
          <p className="pill">Status: {isAuthenticated ? "Authenticated" : "Visitor Mode"}</p>
        </article>

        <article className="panel stack">
          <p className="section-kicker">Performance</p>
          <div className="grid-2">
            <article className="feature-card"><p className="label">Trust Score</p><h3>{currentUser.trustScore}%</h3></article>
            <article className="feature-card"><p className="label">Help Contributions</p><h3>{contributions}</h3></article>
            <article className="feature-card"><p className="label">Requests Created</p><h3>{owned}</h3></article>
            <article className="feature-card"><p className="label">Primary Skills</p><h3>{currentUser.skills.slice(0, 2).join(", ") || "N/A"}</h3></article>
          </div>
        </article>
      </section>

      <article className="panel stack">
        <p className="section-kicker">Badges</p>
        <div className="tag-row">{(currentUser.badges || ["Rising Helper"]).map((badge) => <span key={badge} className="tag">{badge}</span>)}</div>
      </article>
    </section>
  )
}
