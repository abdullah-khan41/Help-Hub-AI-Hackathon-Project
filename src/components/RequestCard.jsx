import { Link } from "react-router-dom"

export default function RequestCard({ request }) {
  return (
    <article className="request-card fade-in">
      <div className="card-meta">
        <span className="tag">{request.category}</span>
        <span className={`tag ${request.status === "Solved" ? "success" : "urgent"}`}>{request.status}</span>
      </div>
      <h3>{request.title}</h3>
      <p>{request.description}</p>
      <div className="tag-row">
        {request.tags.map((tag) => (
          <span key={tag} className="tag">#{tag}</span>
        ))}
      </div>
      <div className="info-row">
        <span className="pill">{request.urgency}</span>
        <span className="pill">{request.location}</span>
        <span className="pill">{request.helpers.length} helpers</span>
      </div>
      <Link className="btn btn-secondary" to={`/request/${request.id}`}>
        View details
      </Link>
    </article>
  )
}
