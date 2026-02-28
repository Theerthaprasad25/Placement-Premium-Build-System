import { useTheme } from '@/context/ThemeContext'
import type { TemplateId } from '@/context/ThemeContext'

const OPTIONS: { id: TemplateId; label: string }[] = [
  { id: 'classic', label: 'Classic' },
  { id: 'modern', label: 'Modern' },
  { id: 'minimal', label: 'Minimal' },
]

function TemplateThumbnail({
  id,
  label,
  isActive,
  onClick,
}: {
  id: TemplateId
  label: string
  isActive: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: 120,
        padding: 'var(--space-1)',
        border: isActive ? '2px solid #2563eb' : '1px solid var(--color-border)',
        borderRadius: 'var(--radius)',
        background: '#fff',
        cursor: 'pointer',
        position: 'relative',
        textAlign: 'left',
      }}
    >
      {isActive && (
        <span
          style={{
            position: 'absolute',
            top: 4,
            right: 4,
            color: '#2563eb',
            fontSize: '1rem',
            fontWeight: 600,
          }}
        >
          ✓
        </span>
      )}
      <div
        style={{
          height: 80,
          display: 'flex',
          flexDirection: id === 'modern' ? 'row' : 'column',
          gap: 4,
        }}
      >
        {id === 'classic' && (
          <>
            <div style={{ height: 12, background: '#111', borderRadius: 1 }} />
            <div style={{ height: 1, background: '#111', width: '100%' }} />
            <div style={{ height: 8, background: 'rgba(17,17,17,0.3)', width: '80%', borderRadius: 1 }} />
            <div style={{ height: 1, background: '#111', width: '100%' }} />
            <div style={{ height: 8, background: 'rgba(17,17,17,0.3)', width: '70%', borderRadius: 1 }} />
          </>
        )}
        {id === 'modern' && (
          <>
            <div style={{ width: 35, background: 'hsl(168, 60%, 40%)', borderRadius: 2 }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ height: 10, background: '#111', borderRadius: 1 }} />
              <div style={{ height: 6, background: 'rgba(17,17,17,0.3)', width: '90%', borderRadius: 1 }} />
              <div style={{ height: 6, background: 'rgba(17,17,17,0.3)', width: '70%', borderRadius: 1 }} />
            </div>
          </>
        )}
        {id === 'minimal' && (
          <>
            <div style={{ height: 14, background: '#111', borderRadius: 1 }} />
            <div style={{ height: 20 }} />
            <div style={{ height: 8, background: 'rgba(17,17,17,0.2)', width: '85%', borderRadius: 1 }} />
            <div style={{ height: 16 }} />
            <div style={{ height: 8, background: 'rgba(17,17,17,0.2)', width: '75%', borderRadius: 1 }} />
          </>
        )}
      </div>
      <div style={{ fontSize: '0.75rem', fontWeight: 500, marginTop: 4 }}>{label}</div>
    </button>
  )
}

export default function TemplatePicker() {
  const { template, setTemplate } = useTheme()

  return (
    <div style={{ marginBottom: 'var(--space-2)' }}>
      <div className="kodnest-panel__label" style={{ marginBottom: 'var(--space-1)' }}>
        Template
      </div>
      <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
        {OPTIONS.map(({ id, label }) => (
          <TemplateThumbnail
            key={id}
            id={id}
            label={label}
            isActive={template === id}
            onClick={() => setTemplate(id)}
          />
        ))}
      </div>
    </div>
  )
}
