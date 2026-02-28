import { useState, useEffect } from 'react'
import TagInput from './TagInput'
import type { ProjectEntry } from '@/types/resume'

const DESC_MAX = 200

export default function ProjectsSection({
  projects,
  onAdd,
  onUpdate,
  onRemove,
}: {
  projects: ProjectEntry[]
  onAdd: () => void
  onUpdate: (id: string, f: (p: ProjectEntry) => ProjectEntry) => void
  onRemove: (id: string) => void
}) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(projects.map((p) => p.id)))

  useEffect(() => {
    setExpanded((prev) => {
      const next = new Set(prev)
      for (const p of projects) {
        if (!next.has(p.id)) next.add(p.id)
      }
      return next
    })
  }, [projects.length])

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="kodnest-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
        <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)' }}>Projects</h3>
        <button type="button" className="kodnest-btn kodnest-btn--secondary kodnest-status-btn" onClick={onAdd}>
          Add Project
        </button>
      </div>
      {projects.map((p) => {
        const isOpen = expanded.has(p.id)
        return (
          <div
            key={p.id}
            style={{
              marginBottom: 'var(--space-2)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius)',
              overflow: 'hidden',
            }}
          >
            <button
              type="button"
              onClick={() => toggle(p.id)}
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: 'var(--space-2)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-heading)',
                fontSize: '1rem',
                fontWeight: 600,
                textAlign: 'left',
              }}
            >
              {p.name || 'Untitled Project'}
              <span style={{ fontSize: '1.25rem', color: 'var(--color-muted)' }}>{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div style={{ padding: '0 var(--space-2) var(--space-2)' }}>
                <div style={{ marginBottom: 'var(--space-1)' }}>
                  <input
                    className="kodnest-input"
                    placeholder="Project Title"
                    value={p.name}
                    onChange={(e) => onUpdate(p.id, (x) => ({ ...x, name: e.target.value }))}
                  />
                </div>
                <div style={{ marginBottom: 'var(--space-1)' }}>
                  <textarea
                    className="kodnest-input kodnest-textarea"
                    placeholder="Description (max 200 chars)"
                    value={p.description}
                    onChange={(e) =>
                      onUpdate(p.id, (x) => ({ ...x, description: e.target.value.slice(0, DESC_MAX) }))
                    }
                    rows={2}
                    maxLength={DESC_MAX}
                  />
                  <div style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)', marginTop: 2 }}>
                    {p.description.length}/{DESC_MAX}
                  </div>
                </div>
                <div style={{ marginBottom: 'var(--space-1)' }}>
                  <div style={{ fontSize: 'var(--text-small)', marginBottom: 4, color: 'var(--color-muted)' }}>
                    Tech Stack
                  </div>
                  <TagInput
                    tags={p.techStack}
                    onAdd={(t) => onUpdate(p.id, (x) => ({ ...x, techStack: [...x.techStack, t] }))}
                    onRemove={(t) =>
                      onUpdate(p.id, (x) => ({ ...x, techStack: x.techStack.filter((s) => s !== t) }))
                    }
                  />
                </div>
                <input
                  className="kodnest-input"
                  placeholder="Live URL (optional)"
                  value={p.liveUrl}
                  onChange={(e) => onUpdate(p.id, (x) => ({ ...x, liveUrl: e.target.value }))}
                  style={{ marginBottom: 'var(--space-1)' }}
                />
                <input
                  className="kodnest-input"
                  placeholder="GitHub URL (optional)"
                  value={p.githubUrl}
                  onChange={(e) => onUpdate(p.id, (x) => ({ ...x, githubUrl: e.target.value }))}
                  style={{ marginBottom: 'var(--space-1)' }}
                />
                <button
                  type="button"
                  className="kodnest-btn kodnest-btn--secondary kodnest-status-btn"
                  onClick={() => onRemove(p.id)}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
