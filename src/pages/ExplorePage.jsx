import { useMemo, useState } from "react"
import PageHeader from "../components/PageHeader"
import RequestCard from "../components/RequestCard"
import { useApp } from "../context/AppContext"

export default function ExplorePage() {
  const { requests } = useApp()
  const [filters, setFilters] = useState({ category: "All", urgency: "All", skill: "", location: "" })

  const categories = ["All", ...new Set(requests.map((request) => request.category))]
  const urgencies = ["All", ...new Set(requests.map((request) => request.urgency))]

  const filtered = useMemo(
    () =>
      requests.filter((request) => {
        const categoryMatch = filters.category === "All" || request.category === filters.category
        const urgencyMatch = filters.urgency === "All" || request.urgency === filters.urgency
        const skillMatch = !filters.skill || `${request.skill} ${request.tags.join(" ")}`.toLowerCase().includes(filters.skill.toLowerCase())
        const locationMatch = !filters.location || request.location.toLowerCase().includes(filters.location.toLowerCase())
        return categoryMatch && urgencyMatch && skillMatch && locationMatch
      }),
    [requests, filters],
  )

  return (
    <section>
      <PageHeader title="Browse help requests with filterable community context." subtitle="Filter by category, urgency, skills, and location to surface the best matches." />

      <section className="feed-grid section">
        <form className="panel stack">
          <div>
            <p className="section-kicker">Filters</p>
            <h2>Refine the feed</h2>
          </div>

          <div className="field">
            <label>Category</label>
            <select value={filters.category} onChange={(e) => setFilters((prev) => ({ ...prev, category: e.target.value }))}>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>

          <div className="field">
            <label>Urgency</label>
            <select value={filters.urgency} onChange={(e) => setFilters((prev) => ({ ...prev, urgency: e.target.value }))}>
              {urgencies.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>

          <div className="field">
            <label>Skills</label>
            <input value={filters.skill} onChange={(e) => setFilters((prev) => ({ ...prev, skill: e.target.value }))} placeholder="React, Figma, Git/GitHub" />
          </div>

          <div className="field">
            <label>Location</label>
            <input value={filters.location} onChange={(e) => setFilters((prev) => ({ ...prev, location: e.target.value }))} placeholder="Karachi, Lahore, Remote" />
          </div>
        </form>

        <div className="stack">
          {filtered.map((request) => <RequestCard key={request.id} request={request} />)}
        </div>
      </section>
    </section>
  )
}
