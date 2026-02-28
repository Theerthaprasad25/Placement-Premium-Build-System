export default function ResumeProof() {
  return (
    <section className="kodnest-context-header" style={{ borderBottom: 'none' }}>
      <h1 className="kodnest-context-header__title">Proof</h1>
      <p className="kodnest-context-header__subtext">
        Placeholder for artifacts and submission links.
      </p>
      <div
        className="kodnest-empty"
        style={{ marginTop: 'var(--space-4)', maxWidth: 480 }}
      >
        <h4 className="kodnest-empty__title">No artifacts yet</h4>
        <p className="kodnest-empty__message">
          Artifacts and proof links will appear here once implemented.
        </p>
      </div>
    </section>
  )
}
