import PageHeader from "../components/PageHeader"
import { useApp } from "../context/AppContext"

export default function AdminPage() {
  const { requests, notifications, users } = useApp()

  const open = requests.filter((request) => request.status === "Open").length
  const solved = requests.length - open
  const critical = requests.filter((request) => request.urgency === "Critical" && request.status === "Open").length

  return (
    <section className="page-grid">
      <PageHeader title="Admin Panel (Bonus)" subtitle="Manage requests, review moderation signals, and monitor analytics." />

      <div className="grid-4">
        <article className="stat-card"><p className="label">Total Requests</p><p className="stat-value">{requests.length}</p></article>
        <article className="stat-card"><p className="label">Open</p><p className="stat-value">{open}</p></article>
        <article className="stat-card"><p className="label">Solved</p><p className="stat-value">{solved}</p></article>
        <article className="stat-card"><p className="label">Critical Open</p><p className="stat-value">{critical}</p></article>
      </div>

      <section className="grid-2">
        <article className="panel stack">
          <p className="section-kicker">Moderation Queue</p>
          <p>{notifications.filter((notification) => !notification.read).length} unread signals need review.</p>
          <p>Suggested action: prioritize critical urgency requests and check for duplicate requests.</p>
        </article>

        <article className="panel stack">
          <p className="section-kicker">Community Analytics</p>
          <p>Registered helper profiles: {users.length}</p>
          <p>Resolution trend: {solved >= open ? "Healthy" : "Needs intervention"}</p>
          <p>Daily strategy: assign top mentors to urgent queue for 2-hour response SLA.</p>
        </article>
      </section>
    </section>
  )
}
