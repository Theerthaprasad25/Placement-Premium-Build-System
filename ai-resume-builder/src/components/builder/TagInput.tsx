import { useState, useRef } from 'react'

export default function TagInput({
  tags,
  onAdd,
  onRemove,
  placeholder = 'Type and press Enter',
}: {
  tags: string[]
  onAdd: (tag: string) => void
  onRemove: (tag: string) => void
  placeholder?: string
}) {
  const [input, setInput] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      const t = input.trim()
      if (t && !tags.includes(t)) {
        onAdd(t)
        setInput('')
      }
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 'var(--space-1)',
        padding: 'var(--space-1) var(--space-2)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius)',
        background: 'var(--color-bg)',
        minHeight: 40,
      }}
    >
      {tags.map((tag) => (
        <span
          key={tag}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            padding: '2px var(--space-1)',
            fontSize: 'var(--text-small)',
            background: 'rgba(17,17,17,0.06)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius)',
          }}
        >
          {tag}
          <button
            type="button"
            onClick={() => onRemove(tag)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              lineHeight: 1,
              fontSize: '1rem',
              color: 'var(--color-muted)',
            }}
            aria-label={`Remove ${tag}`}
          >
            ×
          </button>
        </span>
      ))}
      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        style={{
          flex: 1,
          minWidth: 120,
          border: 'none',
          padding: 'var(--space-1) 0',
          background: 'transparent',
          fontFamily: 'inherit',
          fontSize: 'inherit',
          outline: 'none',
        }}
      />
    </div>
  )
}
