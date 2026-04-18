import { useMemo } from "react"
import { Link, useParams } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import { useApp } from "../context/AppContext"

export default function RequestDetailPage() {
  const { id } = useParams()
  const { requests, volunteerForRequest, markSolved } = useApp()

  const request = useMemo(() => requests.find((item) => item.id === id), [requests, id])

  if (!request) {
    return (
      <section className="page-grid">
        <PageHeader title="Request Not Found" subtitle="Yeh request available nahi hai." />
        <Link className="btn" to="/explore">Back to Explore</Link>
      </section>
    )
  }

  return (
    <section className="page-grid">
      <PageHeader title="Request Detail" subtitle="Full request context, AI summary aur helper actions." />

      <article className="card">
        <div className="request-top">
          <p className="badge">{request.category}</p>
          <p className={`badge ${request.status === "Solved" ? "ok" : "warn"}`}>{request.status}</p>
        </div>
        <h2>{request.title}</h2>
        <p>{request.description}</p>
        <p><strong>Location:</strong> {request.location}</p>
        <p><strong>Urgency:</strong> {request.urgency}</p>
        <p><strong>AI Summary:</strong> {request.aiSummary}</p>
        <h3>Helpers</h3>
        <div className="tag-row">
          {request.helpers.length ? request.helpers.map((helper) => <span className="tag" key={helper}>{helper}</span>) : <span>No helper yet</span>}
        </div>
        <div className="btn-row">
          <button className="btn" onClick={() => volunteerForRequest(request.id)}>I Can Help</button>
          <button className="btn ghost" onClick={() => markSolved(request.id)}>Mark as Solved</button>
          <Link className="btn ghost" to="/messages">Open Messaging</Link>
        </div>
      </article>
    </section>
  )
}
