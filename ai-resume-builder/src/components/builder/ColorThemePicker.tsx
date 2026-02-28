import { useTheme } from '@/context/ThemeContext'
import type { ColorThemeId } from '@/context/ThemeContext'

const COLORS: { id: ColorThemeId; hsl: string }[] = [
  { id: 'teal', hsl: 'hsl(168, 60%, 40%)' },
  { id: 'navy', hsl: 'hsl(220, 60%, 35%)' },
  { id: 'burgundy', hsl: 'hsl(345, 60%, 35%)' },
  { id: 'forest', hsl: 'hsl(150, 50%, 30%)' },
  { id: 'charcoal', hsl: 'hsl(0, 0%, 25%)' },
]

export default function ColorThemePicker() {
  const { color, setColor } = useTheme()

  return (
    <div style={{ marginBottom: 'var(--space-2)' }}>
      <div className="kodnest-panel__label" style={{ marginBottom: 'var(--space-1)' }}>
        Color Theme
      </div>
      <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
        {COLORS.map(({ id, hsl }) => (
          <button
            key={id}
            type="button"
            onClick={() => setColor(id)}
            title={id}
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: hsl,
              border: color === id ? '2px solid #2563eb' : '2px solid transparent',
              cursor: 'pointer',
              boxSizing: 'border-box',
            }}
            aria-label={`Select ${id} theme`}
          />
        ))}
      </div>
    </div>
  )
}
