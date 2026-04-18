import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import { useApp } from "../context/AppContext"
import { suggestHelpNeeds, suggestUserSkills } from "../lib/ai"

export default function OnboardingPage() {
  const { currentUser, setCurrentUser } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: currentUser.name,
    skills: currentUser.skills.join(", "),
    interests: currentUser.interests.join(", "),
    location: currentUser.location,
    bio: currentUser.bio,
  })

  const skillList = form.skills.split(",").map((item) => item.trim()).filter(Boolean)
  const interestList = form.interests.split(",").map((item) => item.trim()).filter(Boolean)

  const suggestions = useMemo(
    () => ({
      canHelp: suggestUserSkills(skillList, interestList),
      needHelp: suggestHelpNeeds(interestList),
    }),
    [form.skills, form.interests],
  )

  const onSubmit = (event) => {
    event.preventDefault()
    setCurrentUser({ ...form, skills: skillList, interests: interestList })
    navigate("/dashboard")
  }

  return (
    <section className="page-grid">
      <PageHeader title="Onboarding" subtitle="Name, skills, interests, location aur profile summary set karein. AI aap ke liye support map suggest karega." />

      <section className="grid-2">
        <form className="panel form-grid" onSubmit={onSubmit}>
          <label>Name<input value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} required /></label>
          <label>Location<input value={form.location} onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))} /></label>
          <label>Skills (comma separated)<input value={form.skills} onChange={(e) => setForm((prev) => ({ ...prev, skills: e.target.value }))} placeholder="React, UI, Resume" /></label>
          <label>Interests (comma separated)<input value={form.interests} onChange={(e) => setForm((prev) => ({ ...prev, interests: e.target.value }))} placeholder="Career, Data, Product" /></label>
          <label>Bio<textarea value={form.bio} onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))} /></label>
          <button className="btn" type="submit">Save & Open Dashboard</button>
        </form>

        <article className="panel stack">
          <p className="section-kicker">AI Suggestions</p>
          <h3>You can help in</h3>
          <div className="tag-row">{suggestions.canHelp.map((item) => <span key={item} className="tag">{item}</span>)}</div>
          <h3>Likely support needs</h3>
          <div className="tag-row">{suggestions.needHelp.map((item) => <span key={item} className="tag">{item}</span>)}</div>
        </article>
      </section>
    </section>
  )
}
