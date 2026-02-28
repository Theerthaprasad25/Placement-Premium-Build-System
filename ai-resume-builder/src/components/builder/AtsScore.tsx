import {
  computeAtsScore,
  getAtsSuggestions,
  getAtsLabel,
  getAtsColor,
} from '@/lib/atsScore'
import type { ResumeData } from '@/types/resume'

interface AtsScoreProps {
  data: ResumeData
  /** Use circular progress (for Preview) vs compact bar (for Builder) */
  variant?: 'circular' | 'compact'
}

export default function AtsScore({ data, variant = 'compact' }: AtsScoreProps) {
  const score = computeAtsScore(data)
  const suggestions = getAtsSuggestions(data)
  const label = getAtsLabel(score)
  const color = getAtsColor(score)

  if (variant === 'circular') {
    const size = 100
    const stroke = 8
    const r = (size - stroke) / 2
    const circumference = 2 * Math.PI * r
    const offset = circumference - (score / 100) * circumference

    return (
      <div
        className="no-print"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--space-2)',
          padding: 'var(--space-3)',
          background: 'var(--color-surface, #f8f9fa)',
          borderRadius: 'var(--radius)',
          marginBottom: 'var(--space-2)',
        }}
      >
        <div style={{ position: 'relative', width: size, height: size }}>
          <svg
            width={size}
            height={size}
            style={{ transform: 'rotate(-90deg)' }}
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke="var(--color-border)"
              strokeWidth={stroke}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={color}
              strokeWidth={stroke}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 300ms ease-out' }}
            />
          </svg>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111' }}>
              {score}
            </span>
            <span style={{ fontSize: '0.7rem', color: 'var(--color-muted)' }}>
              /100
            </span>
          </div>
        </div>
        <div
          style={{
            fontWeight: 600,
            fontSize: '0.9rem',
            color,
          }}
        >
          {label}
        </div>
        {suggestions.length > 0 && (
          <div
            style={{
              width: '100%',
              textAlign: 'left',
              fontSize: 'var(--text-small)',
              color: 'var(--color-muted)',
            }}
          >
            <div style={{ fontWeight: 600, marginBottom: 'var(--space-1)', color: '#111' }}>
              Improve your score
            </div>
            <ul style={{ margin: 0, paddingLeft: 'var(--space-2)', lineHeight: 1.6 }}>
              {suggestions.map((s, i) => (
                <li key={i}>
                  {s.text} (+{s.points} points)
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }

  // Compact bar variant for Builder
  return (
    <div style={{ marginTop: 'var(--space-3)' }}>
      <div className="kodnest-panel__label" style={{ marginBottom: 'var(--space-1)' }}>
        ATS Readiness Score
      </div>
      <div
        style={{
          height: 8,
          background: 'var(--color-border)',
          borderRadius: 'var(--radius)',
          overflow: 'hidden',
          marginBottom: 'var(--space-1)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${score}%`,
            background: color,
            borderRadius: 'var(--radius)',
            transition: 'width 150ms ease-in-out',
          }}
        />
      </div>
      <div style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)', marginBottom: 'var(--space-2)' }}>
        {score}/100 — {label}
      </div>

      {suggestions.length > 0 && (
        <>
          <div className="kodnest-panel__label" style={{ marginBottom: 'var(--space-1)' }}>
            Suggestions
          </div>
          <ul
            style={{
              margin: 0,
              paddingLeft: 'var(--space-2)',
              fontSize: 'var(--text-small)',
              color: 'var(--color-muted)',
              lineHeight: 1.6,
            }}
          >
            {suggestions.map((s, i) => (
              <li key={i}>
                {s.text} (+{s.points} points)
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
