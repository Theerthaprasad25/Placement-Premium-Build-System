import React from 'react'
import { Outlet, useLocation, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { hasArtifact, setArtifact } from '@/lib/rbStorage'
import '../styles/rb-premium.css'

const LOVABLE_URL = 'https://lovable.app'

type RBLayoutProps = {
  stepNum?: number
  title: string
  subtext: string
  promptPlaceholder?: string
  showBuildPanel?: boolean
}

function getStatusBadge(stepNum: number): string {
  if (stepNum >= 8 && hasArtifact(8)) return 'Shipped'
  if (hasArtifact(stepNum)) return 'Artifact uploaded'
  return 'In progress'
}

const FOOTER_LABELS = ['Research', 'Design', 'Build', 'Ship'] as const

export default function RBLayout({
  stepNum = 0,
  title,
  subtext,
  promptPlaceholder = 'Paste or type the prompt to copy into Lovable...',
  showBuildPanel = true,
}: RBLayoutProps) {
  const [, setArtifactVersion] = React.useState(0)
  const location = useLocation()
  const isProof = location.pathname.endsWith('/proof')
  const status = isProof ? 'Proof' : getStatusBadge(stepNum)
  const statusClass = stepNum >= 8 && hasArtifact(8) ? 'rb-topbar__status--shipped' : 'rb-topbar__status--in-progress'

  const researchDone = hasArtifact(1) && hasArtifact(2)
  const designDone = hasArtifact(3) && hasArtifact(4) && hasArtifact(5)
  const buildDone = hasArtifact(6) && hasArtifact(7)
  const shipDone = hasArtifact(8)
  const footerComplete = [researchDone, designDone, buildDone, shipDone]

  return (
    <div className="rb-layout">
      <header className="rb-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--rb-space-2)' }}>
          <Link
            to="/dashboard"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, textDecoration: 'none', color: 'var(--rb-muted)', fontSize: '0.875rem' }}
          >
            <ArrowLeft size={16} />
            Back to Placement Prep
          </Link>
          <span className="rb-topbar__project">AI Resume Builder</span>
        </div>
        <span className="rb-topbar__progress">
          {isProof ? 'Proof' : `Project 3 — Step ${stepNum} of 8`}
        </span>
        <span className={`rb-topbar__status ${statusClass}`}>{status}</span>
      </header>

      <section className="rb-context-header">
        <h1 className="rb-context-header__title">{title}</h1>
        <p className="rb-context-header__subtext">{subtext}</p>
      </section>

      <main className={`rb-main ${!showBuildPanel ? 'rb-main--full' : ''}`}>
        <div className="rb-workspace">
          <Outlet />
        </div>
        {showBuildPanel && (
          <aside className="rb-panel">
            <BuildPanel
              stepNum={stepNum}
              promptPlaceholder={promptPlaceholder}
              onArtifactSaved={() => setArtifactVersion((v) => v + 1)}
            />
          </aside>
        )}
      </main>

      <footer className="rb-footer">
        {FOOTER_LABELS.map((label, i) => (
          <div
            key={label}
            className={`rb-footer__item ${footerComplete[i] ? 'rb-footer__item--complete' : ''}`}
          >
            <span
              className={`rb-footer__checkbox ${footerComplete[i] ? 'rb-footer__checkbox--checked' : ''}`}
              aria-hidden
            />
            {label}
          </div>
        ))}
      </footer>
    </div>
  )
}

function BuildPanel({
  stepNum,
  promptPlaceholder,
  onArtifactSaved,
}: {
  stepNum: number
  promptPlaceholder: string
  onArtifactSaved?: () => void
}) {
  const [prompt, setPrompt] = React.useState('')
  const [copied, setCopied] = React.useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt || promptPlaceholder)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleLovable = () => {
    window.open(LOVABLE_URL, '_blank')
  }

  const handleItWorked = () => {
    const value = prompt.trim() || 'completed'
    setArtifact(stepNum, value)
    onArtifactSaved?.()
  }

  return (
    <>
      <div className="rb-panel__section">
        <div className="rb-panel__label">Copy This Into Lovable</div>
        <textarea
          className="rb-textarea"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={promptPlaceholder}
          rows={6}
        />
        <div className="rb-panel__actions" style={{ marginTop: 8, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="rb-btn-secondary" onClick={handleCopy}>
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button type="button" className="rb-btn-secondary" onClick={handleLovable}>
            Build in Lovable
          </button>
        </div>
      </div>
      <div className="rb-panel__section">
        <div className="rb-panel__label">Status</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="rb-btn-secondary rb-status-btn rb-status-btn--success" onClick={handleItWorked}>
            It Worked
          </button>
          <button type="button" className="rb-btn-secondary rb-status-btn rb-status-btn--error">
            Error
          </button>
          <button type="button" className="rb-btn-secondary rb-status-btn">
            Add Screenshot
          </button>
        </div>
      </div>
    </>
  )
}

