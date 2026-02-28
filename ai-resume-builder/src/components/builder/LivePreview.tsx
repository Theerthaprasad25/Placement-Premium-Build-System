import { useTheme } from '@/context/ThemeContext'
import type { ResumeData } from '@/types/resume'

function SkillPills({ skills }: { skills: string[] }) {
  if (skills.length === 0) return null
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-1)', marginTop: 'var(--space-1)' }}>
      {skills.map((s) => (
        <span
          key={s}
          style={{
            padding: '2px var(--space-1)',
            fontSize: '0.75rem',
            background: 'rgba(17,17,17,0.06)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius)',
          }}
        >
          {s}
        </span>
      ))}
    </div>
  )
}

export default function LivePreview({ data }: { data: ResumeData }) {
  const { template, accentColor } = useTheme()
  const hasSkills =
    data.skills.technical.length > 0 ||
    data.skills.soft.length > 0 ||
    data.skills.tools.length > 0

  const contactLine = [data.personal.email, data.personal.phone, data.personal.location]
    .filter(Boolean)
    .join(' · ') || 'Email · Phone · Location'

  const sidebarContent = (
    <>
      <div style={{ marginBottom: 'var(--space-2)' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 600 }}>
          {data.personal.name || 'Your Name'}
        </div>
        <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.9)' }}>{contactLine}</div>
      </div>
      {(data.github || data.linkedin) && (
        <div style={{ fontSize: '0.7rem', marginBottom: 'var(--space-2)' }}>
          {data.github && <div>↗ {data.github}</div>}
          {data.linkedin && <div>↗ {data.linkedin}</div>}
        </div>
      )}
      {hasSkills && (
        <div>
          <div style={{ fontSize: '0.7rem', fontWeight: 600, marginBottom: 'var(--space-1)' }}>Skills</div>
          {data.skills.technical.length > 0 && (
            <div style={{ marginBottom: 'var(--space-1)' }}>
              {data.skills.technical.map((s) => (
                <span key={s} style={{ display: 'block', fontSize: '0.65rem' }}>{s}</span>
              ))}
            </div>
          )}
          {data.skills.soft.length > 0 && (
            <div style={{ marginBottom: 'var(--space-1)' }}>
              {data.skills.soft.map((s) => (
                <span key={s} style={{ display: 'block', fontSize: '0.65rem' }}>{s}</span>
              ))}
            </div>
          )}
          {data.skills.tools.length > 0 && (
            <div>
              {data.skills.tools.map((s) => (
                <span key={s} style={{ display: 'block', fontSize: '0.65rem' }}>{s}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  )

  const mainContent = (
    <>
      {template !== 'modern' && (
        <div
          className="resume-section"
          style={{
            borderBottom: `1px solid ${template === 'minimal' ? 'transparent' : accentColor}`,
            paddingBottom: 'var(--space-1)',
            marginBottom: 'var(--resume-section-margin, var(--space-2))',
          }}
        >
          <div style={{ fontFamily: template === 'minimal' ? 'var(--font-body)' : 'var(--font-heading)', fontSize: 'var(--resume-header-size, 1.5rem)', fontWeight: 600, color: accentColor }}>
            {data.personal.name || 'Your Name'}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--resume-muted, var(--color-muted))' }}>{contactLine}</div>
        </div>
      )}

      {data.summary && (
        <section className="resume-section" style={{ marginBottom: 'var(--resume-section-margin, var(--space-2))' }}>
          <div style={{ fontWeight: 600, marginBottom: 'var(--space-1)', fontSize: 'var(--resume-section-size, 1rem)', textTransform: 'var(--resume-section-transform, none)', letterSpacing: 'var(--resume-section-spacing, 0)', color: accentColor }}>Summary</div>
          <div>{data.summary}</div>
        </section>
      )}

      {data.education.length > 0 && (
        <section className="resume-section" style={{ marginBottom: 'var(--resume-section-margin, var(--space-2))' }}>
          <div style={{ fontWeight: 600, marginBottom: 'var(--space-1)', fontSize: 'var(--resume-section-size, 1rem)', textTransform: 'var(--resume-section-transform, none)', letterSpacing: 'var(--resume-section-spacing, 0)', color: accentColor }}>Education</div>
          {data.education.map((e) => (
            <div key={e.id} style={{ marginBottom: 'var(--space-1)' }}>
              <div>{e.school || 'School'}</div>
              <div style={{ fontSize: '0.8em', color: 'var(--resume-muted, var(--color-muted))' }}>{e.degree} {e.dates && `· ${e.dates}`}</div>
              {e.details && <div style={{ fontSize: '0.85em' }}>{e.details}</div>}
            </div>
          ))}
        </section>
      )}

      {data.experience.length > 0 && (
        <section className="resume-section" style={{ marginBottom: 'var(--resume-section-margin, var(--space-2))' }}>
          <div style={{ fontWeight: 600, marginBottom: 'var(--space-1)', fontSize: 'var(--resume-section-size, 1rem)', textTransform: 'var(--resume-section-transform, none)', letterSpacing: 'var(--resume-section-spacing, 0)', color: accentColor }}>Experience</div>
          {data.experience.map((e) => (
            <div key={e.id} style={{ marginBottom: 'var(--space-1)' }}>
              <div>{e.company || 'Company'} — {e.role || 'Role'}</div>
              <div style={{ fontSize: '0.8em', color: 'var(--resume-muted, var(--color-muted))' }}>{e.dates}</div>
              {e.details && <div style={{ fontSize: '0.85em', whiteSpace: 'pre-line' }}>{e.details}</div>}
            </div>
          ))}
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="resume-section" style={{ marginBottom: 'var(--resume-section-margin, var(--space-2))' }}>
          <div style={{ fontWeight: 600, marginBottom: 'var(--space-1)', fontSize: 'var(--resume-section-size, 1rem)', textTransform: 'var(--resume-section-transform, none)', letterSpacing: 'var(--resume-section-spacing, 0)', color: accentColor }}>Projects</div>
          {data.projects.map((p) => (
            <div key={p.id} style={{ marginBottom: 'var(--space-2)', padding: 'var(--space-2)', border: template === 'minimal' ? 'none' : '1px solid var(--color-border)', borderRadius: 'var(--radius)' }}>
              <div style={{ fontWeight: 600 }}>{p.name || 'Project'}</div>
              {p.description && <div style={{ fontSize: '0.85em', marginTop: 'var(--space-1)' }}>{p.description}</div>}
              <SkillPills skills={p.techStack} />
              <div style={{ fontSize: '0.8em', color: 'var(--resume-muted, var(--color-muted))', marginTop: 'var(--space-1)' }}>
                {p.liveUrl && <span>↗ {p.liveUrl}</span>}
                {p.liveUrl && p.githubUrl && ' · '}
                {p.githubUrl && <span>↗ {p.githubUrl}</span>}
              </div>
            </div>
          ))}
        </section>
      )}

      {hasSkills && template !== 'modern' && (
        <section className="resume-section">
          <div style={{ fontWeight: 600, marginBottom: 'var(--space-1)', fontSize: 'var(--resume-section-size, 1rem)', textTransform: 'var(--resume-section-transform, none)', letterSpacing: 'var(--resume-section-spacing, 0)', color: accentColor }}>Skills</div>
          {data.skills.technical.length > 0 && (
            <div style={{ marginBottom: 'var(--space-1)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-muted)', marginBottom: 2 }}>Technical</div>
              <SkillPills skills={data.skills.technical} />
            </div>
          )}
          {data.skills.soft.length > 0 && (
            <div style={{ marginBottom: 'var(--space-1)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-muted)', marginBottom: 2 }}>Soft</div>
              <SkillPills skills={data.skills.soft} />
            </div>
          )}
          {data.skills.tools.length > 0 && (
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-muted)', marginBottom: 2 }}>Tools</div>
              <SkillPills skills={data.skills.tools} />
            </div>
          )}
        </section>
      )}

      {(data.github || data.linkedin) && template !== 'modern' && (
        <section style={{ marginTop: 'var(--space-2)' }}>
          <div style={{ fontWeight: 600, marginBottom: 'var(--space-1)', fontSize: 'var(--resume-section-size, 1rem)', textTransform: 'var(--resume-section-transform, none)', letterSpacing: 'var(--resume-section-spacing, 0)', color: accentColor }}>Links</div>
          <div style={{ fontSize: '0.8em', color: 'var(--resume-muted, var(--color-muted))' }}>
            {data.github && <div>↗ GitHub: {data.github}</div>}
            {data.linkedin && <div>↗ LinkedIn: {data.linkedin}</div>}
          </div>
        </section>
      )}
    </>
  )

  const isModern = template === 'modern'

  return (
    <div>
      <div className="kodnest-panel__label" style={{ marginBottom: 'var(--space-2)' }}>
        Live Preview
      </div>
      <div
        className="resume-preview"
        data-template={template}
        style={{
          '--resume-accent': accentColor,
          padding: isModern ? 0 : 'var(--space-3)',
          border: 'var(--resume-border, 1px solid var(--color-border))',
          borderRadius: 'var(--radius)',
          background: '#fff',
          minHeight: 400,
          fontFamily: template === 'minimal' ? 'var(--font-body)' : 'var(--font-body)',
          fontSize: '0.875rem',
          lineHeight: 1.5,
          color: '#111',
          overflow: 'hidden',
          wordWrap: 'break-word',
          overflowWrap: 'break-word',
          display: isModern ? 'flex' : 'block',
        } as React.CSSProperties}
      >
        {isModern ? (
          <>
            <div
              style={{
                width: '35%',
                padding: 'var(--space-2)',
                background: accentColor,
                color: '#fff',
                fontSize: '0.8rem',
              }}
            >
              {sidebarContent}
            </div>
            <div style={{ flex: 1, padding: 'var(--space-2)' }}>{mainContent}</div>
          </>
        ) : (
          mainContent
        )}
      </div>
    </div>
  )
}
