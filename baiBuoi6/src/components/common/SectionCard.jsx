function SectionCard({ title, subtitle, children }) {
  return (
    <section className="section-card">
      <header className="section-header">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </header>
      <div className="section-body">{children}</div>
    </section>
  )
}

export default SectionCard
