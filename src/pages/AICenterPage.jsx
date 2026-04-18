import PageHeader from "../components/PageHeader"
import { useApp } from "../context/AppContext"

export default function AICenterPage() {
  const { aiInsights, requests } = useApp()

  const trendLines = [
    `Most demand in ${aiInsights.topCategory}`,
    `${aiInsights.urgentBacklog} urgent requests currently open`,
    `${aiInsights.solved} requests solved by community helpers`,
  ]

  return (
    <section className="page-grid">
      <PageHeader title="AI Center" subtitle="Insights, trend summaries, and guidance for better community decisions." />

      <div className="grid-3">
        <article className="stat-card"><p className="label">Open Queue</p><p className="stat-value">{aiInsights.open}</p></article>
        <article className="stat-card"><p className="label">Urgent Backlog</p><p className="stat-value">{aiInsights.urgentBacklog}</p></article>
        <article className="stat-card"><p className="label">Top Category</p><p className="stat-value">{aiInsights.topCategory}</p></article>
      </div>

      <article className="panel stack">
        <p className="section-kicker">AI Suggestions</p>
        {trendLines.map((line) => <p key={line}>• {line}</p>)}
        <p>• {aiInsights.recommendation}</p>
      </article>

      <article className="panel stack">
        <p className="section-kicker">Recent AI Summaries</p>
        {requests.slice(0, 5).map((request) => <p key={request.id}>• {request.aiSummary}</p>)}
      </article>
    </section>
  )
}
