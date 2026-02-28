import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { hasArtifact, getProofLinks, setProofLinks } from '@/lib/rbStorage'
import { RB_STEPS } from '@/lib/rbStorage'

export default function RBProof() {
  const [lovable, setLovable] = useState('')
  const [github, setGithub] = useState('')
  const [deploy, setDeploy] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const links = getProofLinks()
    setLovable(links.lovable)
    setGithub(links.github)
    setDeploy(links.deploy)
  }, [])

  const handleSave = () => {
    setProofLinks({ lovable, github, deploy })
  }

  const handleCopyFinal = () => {
    const lines = [
      'AI Resume Builder — Build Track',
      '',
      'Steps completed:',
      ...RB_STEPS.map((s) => `  ${s.stepNum}. ${s.title}: ${hasArtifact(s.stepNum) ? '✓' : '—'}`),
      '',
      'Links:',
      `  Lovable: ${lovable || '(not set)'}`,
      `  GitHub: ${github || '(not set)'}`,
      `  Deploy: ${deploy || '(not set)'}`,
    ]
    navigator.clipboard.writeText(lines.join('\n'))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rb-card" style={{ maxWidth: 560 }}>
      <h3 style={{ margin: '0 0 16px', fontSize: '1.25rem' }}>Step status</h3>
      <ul style={{ margin: '0 0 24px', paddingLeft: 20 }}>
        {RB_STEPS.map((s) => (
          <li
            key={s.path}
            className={hasArtifact(s.stepNum) ? 'rb-step-status--complete' : 'rb-step-status--pending'}
            style={{ marginBottom: 8 }}
          >
            Step {s.stepNum}: {s.title} — {hasArtifact(s.stepNum) ? '✓' : '—'}
          </li>
        ))}
      </ul>

      <h3 style={{ margin: '0 0 12px', fontSize: '1.25rem' }}>Links</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: 4, color: 'var(--rb-muted)' }}>
            Lovable link
          </label>
          <input
            type="url"
            className="rb-input"
            value={lovable}
            onChange={(e) => setLovable(e.target.value)}
            onBlur={handleSave}
            placeholder="https://..."
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: 4, color: 'var(--rb-muted)' }}>
            GitHub link
          </label>
          <input
            type="url"
            className="rb-input"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
            onBlur={handleSave}
            placeholder="https://..."
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: 4, color: 'var(--rb-muted)' }}>
            Deploy link
          </label>
          <input
            type="url"
            className="rb-input"
            value={deploy}
            onChange={(e) => setDeploy(e.target.value)}
            onBlur={handleSave}
            placeholder="https://..."
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <button type="button" className="rb-btn-primary" onClick={handleCopyFinal}>
          {copied ? 'Copied' : 'Copy Final Submission'}
        </button>
        <Link to="/rb/01-problem" className="rb-btn-secondary" style={{ textDecoration: 'none' }}>
          Back to Step 1
        </Link>
      </div>
    </div>
  )
}
