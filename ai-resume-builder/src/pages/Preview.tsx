import { useState } from 'react'
import { useResume } from '@/context/ResumeContext'
import { useTheme } from '@/context/ThemeContext'
import TemplatePicker from '@/components/builder/TemplatePicker'
import ColorThemePicker from '@/components/builder/ColorThemePicker'
import AtsScore from '@/components/builder/AtsScore'
import Toast from '@/components/builder/Toast'
import { resumeToPlainText } from '@/lib/resumeToPlainText'
import { getExportWarning } from '@/lib/exportValidation'

export default function Preview() {
  const { data } = useResume()
  const { template, accentColor } = useTheme()
  const [copied, setCopied] = useState(false)
  const [showPdfToast, setShowPdfToast] = useState(false)
  const exportWarning = getExportWarning(data)

  const handlePrint = () => {
    window.print()
    setShowPdfToast(true)
  }

  const handleCopyText = async () => {
    const text = resumeToPlainText(data)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback for older browsers
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <section
      style={{
        padding: 'var(--space-4) var(--space-3)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minHeight: 'calc(100vh - 56px)',
        background: '#fff',
        color: '#111',
      }}
    >
      <div
        className="no-print"
        style={{
          width: '100%',
          maxWidth: 720,
          marginBottom: 'var(--space-2)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-2)',
        }}
      >
        <AtsScore data={data} variant="circular" />
        <TemplatePicker />
        <ColorThemePicker />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="kodnest-btn kodnest-btn--primary"
            onClick={handlePrint}
          >
            Download PDF
          </button>
          <button
            type="button"
            className="kodnest-btn kodnest-btn--secondary"
            onClick={handleCopyText}
          >
            {copied ? 'Copied' : 'Copy Resume as Text'}
          </button>
        </div>
        {exportWarning && (
          <p
            style={{
              margin: 0,
              fontSize: 'var(--text-small)',
              color: 'var(--color-warning)',
            }}
          >
            {exportWarning}
          </p>
        )}
      </div>

      {showPdfToast && (
        <Toast message="PDF export ready! Check your downloads." onClose={() => setShowPdfToast(false)} />
      )}

      <article
        id="print-resume"
        className="resume-preview print-resume-container"
        data-template={template}
        style={{
          '--resume-accent': accentColor,
          maxWidth: 720,
          width: '100%',
          padding: template === 'modern' ? 0 : 'var(--space-4)',
          fontFamily: 'var(--font-body)',
          fontSize: '1rem',
          lineHeight: 1.6,
          color: '#111',
          background: '#fff',
          overflow: 'hidden',
          wordWrap: 'break-word',
          overflowWrap: 'break-word',
          display: template === 'modern' ? 'flex' : 'block',
        } as React.CSSProperties}
      >
        {template === 'modern' && (
          <div
            className="resume-sidebar"
            style={{
              width: '35%',
              padding: 'var(--space-4)',
              background: accentColor,
              color: '#fff',
              fontSize: '0.9rem',
            }}
          >
            <h1 style={{ margin: '0 0 var(--space-2)', fontSize: '1.25rem', fontWeight: 600 }}>
              {data.personal.name || 'Your Name'}
            </h1>
            <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.95 }}>
              {[data.personal.email, data.personal.phone, data.personal.location]
                .filter(Boolean)
                .join(' · ') || 'Email · Phone · Location'}
            </p>
            {(data.github || data.linkedin) && (
              <div style={{ marginTop: 'var(--space-2)', fontSize: '0.8rem' }}>
                {data.github && <div>↗ {data.github}</div>}
                {data.linkedin && <div>↗ {data.linkedin}</div>}
              </div>
            )}
            {(data.skills.technical.length > 0 || data.skills.soft.length > 0 || data.skills.tools.length > 0) && (
              <div style={{ marginTop: 'var(--space-3)' }}>
                <div style={{ fontWeight: 600, marginBottom: 'var(--space-1)' }}>Skills</div>
                {data.skills.technical.map((s) => (
                  <div key={s} style={{ fontSize: '0.8rem' }}>{s}</div>
                ))}
                {data.skills.soft.map((s) => (
                  <div key={s} style={{ fontSize: '0.8rem' }}>{s}</div>
                ))}
                {data.skills.tools.map((s) => (
                  <div key={s} style={{ fontSize: '0.8rem' }}>{s}</div>
                ))}
              </div>
            )}
          </div>
        )}
        <div style={{ flex: template === 'modern' ? 1 : undefined, padding: template === 'modern' ? 'var(--space-4)' : 0 }}>
        {template !== 'modern' && (
        <header
          className="resume-section"
          style={{
            borderBottom: template === 'minimal' ? 'none' : `1px solid ${accentColor}`,
            paddingBottom: 'var(--space-2)',
            marginBottom: 'var(--space-3)',
          }}
        >
          <h1
            style={{
              margin: 0,
              fontFamily: template === 'minimal' ? 'var(--font-body)' : 'var(--font-heading)',
              fontSize: 'var(--resume-header-size, 2rem)',
              fontWeight: 600,
              lineHeight: 1.3,
              color: accentColor,
            }}
          >
            {data.personal.name || 'Your Name'}
          </h1>
          <p
            style={{
              margin: 'var(--space-1) 0 0',
              fontSize: '0.875rem',
              color: 'var(--resume-muted, rgba(17,17,17,0.6))',
            }}
          >
            {[data.personal.email, data.personal.phone, data.personal.location]
              .filter(Boolean)
              .join(' · ') || 'Email · Phone · Location'}
          </p>
        </header>
        )}

        {data.summary && (
          <section className="resume-section" style={{ marginBottom: 'var(--space-3)' }}>
            <h2
              style={{
                margin: '0 0 var(--space-1)',
                fontFamily: template === 'minimal' ? 'var(--font-body)' : 'var(--font-heading)',
                fontSize: 'var(--resume-section-size, 1.25rem)',
                fontWeight: 600,
                textTransform: 'var(--resume-section-transform, uppercase)',
                letterSpacing: 'var(--resume-section-spacing, 0.05em)',
                color: accentColor,
              }}
            >
              Summary
            </h2>
            <p style={{ margin: 0 }}>{data.summary}</p>
          </section>
        )}

        {data.education.length > 0 && (
          <section className="resume-section" style={{ marginBottom: 'var(--space-3)' }}>
            <h2
              style={{
                margin: '0 0 var(--space-2)',
                fontFamily: template === 'minimal' ? 'var(--font-body)' : 'var(--font-heading)',
                fontSize: 'var(--resume-section-size, 1.25rem)',
                fontWeight: 600,
                textTransform: 'var(--resume-section-transform, uppercase)',
                letterSpacing: 'var(--resume-section-spacing, 0.05em)',
                color: accentColor,
              }}
            >
              Education
            </h2>
            {data.education.map((e) => (
              <div key={e.id} className="resume-section" style={{ marginBottom: 'var(--space-2)' }}>
                <div style={{ fontWeight: 600 }}>{e.school || 'School'}</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>
                  {e.degree} {e.dates && `· ${e.dates}`}
                </div>
                {e.details && (
                  <p style={{ margin: 'var(--space-1) 0 0', fontSize: '0.9375rem' }}>
                    {e.details}
                  </p>
                )}
              </div>
            ))}
          </section>
        )}

        {data.experience.length > 0 && (
          <section className="resume-section" style={{ marginBottom: 'var(--space-3)' }}>
            <h2
              style={{
                margin: '0 0 var(--space-2)',
                fontFamily: template === 'minimal' ? 'var(--font-body)' : 'var(--font-heading)',
                fontSize: 'var(--resume-section-size, 1.25rem)',
                fontWeight: 600,
                textTransform: 'var(--resume-section-transform, uppercase)',
                letterSpacing: 'var(--resume-section-spacing, 0.05em)',
                color: accentColor,
              }}
            >
              Experience
            </h2>
            {data.experience.map((e) => (
              <div
                key={e.id}
                className="resume-experience-item"
                style={{ marginBottom: 'var(--space-2)' }}
              >
                <div style={{ fontWeight: 600 }}>
                  {e.company || 'Company'} — {e.role || 'Role'}
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>
                  {e.dates}
                </div>
                {e.details && (
                  <p style={{ margin: 'var(--space-1) 0 0', fontSize: '0.9375rem' }}>
                    {e.details}
                  </p>
                )}
              </div>
            ))}
          </section>
        )}

        {data.projects.length > 0 && (
          <section className="resume-section" style={{ marginBottom: 'var(--space-3)' }}>
            <h2
              style={{
                margin: '0 0 var(--space-2)',
                fontFamily: template === 'minimal' ? 'var(--font-body)' : 'var(--font-heading)',
                fontSize: 'var(--resume-section-size, 1.25rem)',
                fontWeight: 600,
                textTransform: 'var(--resume-section-transform, uppercase)',
                letterSpacing: 'var(--resume-section-spacing, 0.05em)',
                color: accentColor,
              }}
            >
              Projects
            </h2>
            {data.projects.map((p) => (
              <div
                key={p.id}
                className="resume-project-item"
                style={{
                  marginBottom: 'var(--space-2)',
                  padding: 'var(--space-2)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius)',
                }}
              >
                <div style={{ fontWeight: 600 }}>{p.name || 'Project'}</div>
                {p.description && (
                  <p style={{ margin: 'var(--space-1) 0 0', fontSize: '0.9375rem' }}>
                    {p.description}
                  </p>
                )}
                {p.techStack.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-1)', marginTop: 'var(--space-1)' }}>
                    {p.techStack.map((s) => (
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
                )}
                {(p.liveUrl || p.githubUrl) && (
                  <div style={{ fontSize: '0.875rem', color: 'var(--color-muted)', marginTop: 'var(--space-1)' }}>
                    {p.liveUrl && <span>↗ {p.liveUrl}</span>}
                    {p.liveUrl && p.githubUrl && ' · '}
                    {p.githubUrl && <span>↗ {p.githubUrl}</span>}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {(data.skills.technical.length > 0 || data.skills.soft.length > 0 || data.skills.tools.length > 0) && template !== 'modern' && (
          <section className="resume-section" style={{ marginBottom: 'var(--space-3)' }}>
            <h2
              style={{
                margin: '0 0 var(--space-1)',
                fontFamily: template === 'minimal' ? 'var(--font-body)' : 'var(--font-heading)',
                fontSize: 'var(--resume-section-size, 1.25rem)',
                fontWeight: 600,
                textTransform: 'var(--resume-section-transform, uppercase)',
                letterSpacing: 'var(--resume-section-spacing, 0.05em)',
                color: accentColor,
              }}
            >
              Skills
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-1)' }}>
              {data.skills.technical.map((s) => (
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
              {data.skills.soft.map((s) => (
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
              {data.skills.tools.map((s) => (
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
          </section>
        )}

        {(data.github || data.linkedin) && template !== 'modern' && (
          <section
            className="resume-section"
            style={{
              marginTop: 'var(--space-3)',
              paddingTop: 'var(--space-2)',
              borderTop: '1px solid var(--color-border)',
              fontSize: '0.875rem',
              color: 'rgba(17,17,17,0.6)',
            }}
          >
            {data.github && <div>GitHub: {data.github}</div>}
            {data.linkedin && <div>LinkedIn: {data.linkedin}</div>}
          </section>
        )}

        {!data.personal.name &&
          !data.summary &&
          data.education.length === 0 &&
          data.experience.length === 0 &&
          data.projects.length === 0 &&
          data.skills.technical.length === 0 &&
          data.skills.soft.length === 0 &&
          data.skills.tools.length === 0 && (
            <p style={{ color: 'var(--color-muted)', fontStyle: 'italic' }}>
              No content yet. Add your details in the Builder.
            </p>
          )}
        </div>
      </article>
    </section>
  )
}
