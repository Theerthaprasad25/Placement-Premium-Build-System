import { Outlet, NavLink } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="kodnest-page">
      <header className="kodnest-topbar">
        <NavLink to="/" className="kodnest-topbar__project" style={{ textDecoration: 'none', color: 'inherit' }}>
          AI Resume Builder
        </NavLink>
        <nav style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
          <NavLink
            to="/builder"
            className={({ isActive }) =>
              isActive ? 'kodnest-topbar__project' : 'kodnest-topbar__progress'
            }
          >
            Builder
          </NavLink>
          <NavLink
            to="/preview"
            className={({ isActive }) =>
              isActive ? 'kodnest-topbar__project' : 'kodnest-topbar__progress'
            }
          >
            Preview
          </NavLink>
          <NavLink
            to="/proof"
            className={({ isActive }) =>
              isActive ? 'kodnest-topbar__project' : 'kodnest-topbar__progress'
            }
          >
            Proof
          </NavLink>
        </nav>
        <span className="kodnest-topbar__status kodnest-topbar__status--in-progress">
          Draft
        </span>
      </header>
      <main style={{ flex: 1, minHeight: 0 }}>
        <Outlet />
      </main>
    </div>
  )
}
