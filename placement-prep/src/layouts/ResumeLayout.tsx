import { Outlet, NavLink, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import '../styles/resume.css'

export default function ResumeLayout() {
  return (
    <div className="kodnest-page" style={{ background: 'var(--color-bg)' }}>
      <header className="kodnest-topbar">
        <Link
          to="/dashboard"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            textDecoration: 'none',
            color: 'inherit',
            fontSize: 'var(--text-small)',
            fontWeight: 500,
            padding: 'var(--space-1) var(--space-2)',
            borderRadius: 'var(--radius)',
          }}
          className="kodnest-topbar__progress"
        >
          <ArrowLeft style={{ width: 16, height: 16 }} />
          Back to Placement Prep
        </Link>
        <Link to="/" className="kodnest-topbar__project" style={{ textDecoration: 'none', color: 'inherit' }}>
          KodNest Premium
        </Link>
        <nav style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
          <NavLink
            to="/resume/builder"
            className={({ isActive }) =>
              isActive ? 'kodnest-topbar__project' : 'kodnest-topbar__progress'
            }
          >
            Builder
          </NavLink>
          <NavLink
            to="/resume/preview"
            className={({ isActive }) =>
              isActive ? 'kodnest-topbar__project' : 'kodnest-topbar__progress'
            }
          >
            Preview
          </NavLink>
          <NavLink
            to="/resume/proof"
            className={({ isActive }) =>
              isActive ? 'kodnest-topbar__project' : 'kodnest-topbar__progress'
            }
          >
            Proof
          </NavLink>
        </nav>
        <Link to="/dashboard" className="kodnest-topbar__status kodnest-topbar__status--in-progress">
          Dashboard
        </Link>
      </header>
      <main style={{ flex: 1, minHeight: 0 }}>
        <Outlet />
      </main>
    </div>
  )
}
