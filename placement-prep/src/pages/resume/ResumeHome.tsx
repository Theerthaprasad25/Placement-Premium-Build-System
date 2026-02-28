import { Link } from 'react-router-dom'

export default function ResumeHome() {
  return (
    <section
      className="kodnest-context-header"
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: 'var(--space-5) var(--space-3)',
      }}
    >
      <h1 className="kodnest-context-header__title" style={{ marginBottom: 'var(--space-2)' }}>
        Build a Resume That Gets Read.
      </h1>
      <p className="kodnest-context-header__subtext" style={{ marginBottom: 'var(--space-4)' }}>
        Create a clean, ATS-friendly resume with premium typography.
      </p>
      <Link to="/resume/builder" className="kodnest-btn kodnest-btn--primary">
        Start Building
      </Link>
    </section>
  )
}
