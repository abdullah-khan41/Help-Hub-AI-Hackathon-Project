export default function PageHeader({ title, subtitle, action }) {
  return (
    <section className="page-hero">
      <div className="panel">
        <p className="eyebrow">Helplytics AI</p>
        <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)" }}>{title}</h1>
        <p>{subtitle}</p>
        {action ? <div className="hero-actions">{action}</div> : null}
      </div>
    </section>
  )
}
