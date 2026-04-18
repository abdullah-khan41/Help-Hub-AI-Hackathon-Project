import { Link } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import RequestCard from "../components/RequestCard"
import StatCard from "../components/StatCard"
import { useApp } from "../context/AppContext"

export default function DashboardPage() {
  const { requests, aiInsights, currentUser, notifications } = useApp()
  const recent = requests.slice(0, 3)

  return (
    <section className="page-grid">
      <PageHeader
        title="Command Dashboard"
        subtitle="Community health, active requests, progress insights, and quick actions in one place."
        action={<Link to="/create" className="btn">Create Request</Link>}
      />

      <div className="grid-4">
        <StatCard label="Open Requests" value={aiInsights.open} note="Need helper response" />
        <StatCard label="Solved Requests" value={aiInsights.solved} note="Community delivered" />
        <StatCard label="Urgent Backlog" value={aiInsights.urgentBacklog} note="High priority queue" />
        <StatCard label="Trust Score" value={`${currentUser.trustScore}%`} note="Based on outcomes" />
      </div>

      <section className="grid-2">
        <article className="panel stack">
          <p className="section-kicker">AI Recommendation</p>
          <h3>{aiInsights.recommendation}</h3>
          <p>Action plan: high urgency items ko top helpers ke saath auto-prioritize karein.</p>
          <div className="btn-row">
            <Link to="/ai-center" className="btn btn-secondary">Open AI Center</Link>
            <Link to="/explore" className="btn btn-secondary">Open Explore Feed</Link>
          </div>
        </article>

        <article className="panel stack">
          <p className="section-kicker">Quick Actions</p>
          <h3>Daily operations</h3>
          <p>Unread notifications: {notifications.filter((item) => !item.read).length}</p>
          <p>Recent activity: {recent[0]?.title || "No recent requests"}</p>
          <div className="btn-row">
            <Link to="/notifications" className="btn btn-secondary">Review Alerts</Link>
            <Link to="/messages" className="btn btn-secondary">Open Messages</Link>
          </div>
        </article>
      </section>

      <section className="grid-3">
        {recent.map((request) => <RequestCard key={request.id} request={request} />)}
      </section>
    </section>
  )
}
