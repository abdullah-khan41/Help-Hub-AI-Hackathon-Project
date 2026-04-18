import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import { useApp } from "../context/AppContext"
import { detectCategory, detectUrgency, rewriteDescription, suggestTags } from "../lib/ai"

export default function CreateRequestPage() {
  const { createRequest, currentUser } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: "", description: "", category: "", urgency: "", tags: "", skill: "", location: currentUser.location })

  const ai = useMemo(() => {
    const source = `${form.title} ${form.description}`
    return {
      category: detectCategory(source),
      urgency: detectUrgency(source),
      tags: suggestTags(source),
      rewrite: rewriteDescription(form.description),
    }
  }, [form.title, form.description])

  const onSubmit = (event) => {
    event.preventDefault()
    const request = createRequest({
      ...form,
      tags: form.tags.split(",").map((item) => item.trim()).filter(Boolean),
      category: form.category || ai.category,
      urgency: form.urgency || ai.urgency,
    })

    navigate(`/request/${request.id}`)
  }

  return (
    <section className="page-grid">
      <PageHeader title="Create Request" subtitle="AI-assisted request composer: auto category, tags aur rewrite suggestions." />

      <form className="card form-grid" onSubmit={onSubmit}>
        <label>Title<input value={form.title} onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))} required /></label>
        <label>Description<textarea value={form.description} onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))} rows={5} required /></label>
        <label>Tags (comma separated)<input value={form.tags} onChange={(e) => setForm((prev) => ({ ...prev, tags: e.target.value }))} placeholder="react, assignment" /></label>
        <div className="grid-2">
          <label>Category<input value={form.category} onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))} placeholder={`AI: ${ai.category}`} /></label>
          <label>Urgency<input value={form.urgency} onChange={(e) => setForm((prev) => ({ ...prev, urgency: e.target.value }))} placeholder={`AI: ${ai.urgency}`} /></label>
        </div>
        <div className="grid-2">
          <label>Skill<input value={form.skill} onChange={(e) => setForm((prev) => ({ ...prev, skill: e.target.value }))} placeholder="React" /></label>
          <label>Location<input value={form.location} onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))} /></label>
        </div>
        <button className="btn" type="submit">Publish Request</button>
      </form>

      <article className="card">
        <h3>AI Suggestions</h3>
        <p><strong>Suggested Category:</strong> {ai.category}</p>
        <p><strong>Suggested Urgency:</strong> {ai.urgency}</p>
        <div className="tag-row">{ai.tags.map((tag) => <span key={tag} className="tag">#{tag}</span>)}</div>
        <p><strong>Rewrite Suggestion:</strong> {ai.rewrite || "Description enter karein to AI rewrite show hoga."}</p>
      </article>
    </section>
  )
}
