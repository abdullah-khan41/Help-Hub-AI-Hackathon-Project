import { Link } from "react-router-dom"
import { useApp } from "../context/AppContext"

export default function LandingPage() {
  const { requests, leaderboard } = useApp()

  return (
    <section className="page-grid">
      <section className="hero-grid">
        <header className="hero-copy">
          <p className="eyebrow">Community Support Platform</p>
          <h1>Helplytics AI</h1>
          <p>
            Students ko timely help, helpers ko impact visibility, aur admins ko community analytics dene ke liye multi-page product experience.
          </p>
          <div className="hero-actions">
            <Link to="/auth" className="btn">Start with Login</Link>
            <Link to="/explore" className="btn btn-secondary">Explore Requests</Link>
          </div>
        </header>

        <article className="hero-panel">
          <span className="orb" />
          <p className="eyebrow">Live Community Snapshot</p>
          <h3>{requests.filter((item) => item.status === "Open").length} open requests</h3>
          <p>Top helper: {leaderboard[0]?.name || "N/A"}</p>
          <p>Most active location: Karachi / Lahore / Remote</p>
        </article>
      </section>

      <section className="card-grid">
        <article className="feature-card">
          <p className="section-kicker">Problem</p>
          <h3>Students get stuck</h3>
          <p>No unified place to ask focused help with urgency and context.</p>
        </article>
        <article className="feature-card">
          <p className="section-kicker">Vision</p>
          <h3>Connect helpers fast</h3>
          <p>Skilled peers can discover where they can create highest impact.</p>
        </article>
        <article className="feature-card">
          <p className="section-kicker">Outcome</p>
          <h3>Track contribution</h3>
          <p>Trust score, badges, leaderboard, and solved-request analytics.</p>
        </article>
      </section>

      <section className="panel stack">
        <p className="section-kicker">Mandatory Product Scope</p>
        <h2>Batch 17 Ready Build</h2>
        <div className="grid-2">
          <div>
            <p>Included pages:</p>
            <p>Landing, Auth, Onboarding, Dashboard, Explore, Create Request, Request Detail, Messaging, Leaderboard, AI Center, Notifications, Profile, Admin.</p>
          </div>
          <div>
            <p>Included features:</p>
            <p>AI categorization, urgency detection, suggested tags, request summaries, leaderboard, notifications, trust score.</p>
          </div>
        </div>
      </section>
    </section>
  )
}
