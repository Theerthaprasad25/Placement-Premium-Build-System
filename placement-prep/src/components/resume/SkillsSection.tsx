import { useState } from 'react'
import TagInput from './TagInput'
import { SUGGESTED_SKILLS } from '@/lib/suggestedSkills'
import type { SkillsData } from '@/types/resume'

const CATEGORIES: { key: keyof SkillsData; label: string }[] = [
  { key: 'technical', label: 'Technical Skills' },
  { key: 'soft', label: 'Soft Skills' },
  { key: 'tools', label: 'Tools & Technologies' },
]

export default function SkillsSection({
  skills,
  onChange,
}: {
  skills: SkillsData
  onChange: (s: SkillsData) => void
}) {
  const [suggesting, setSuggesting] = useState(false)

  const updateCategory = (key: keyof SkillsData, items: string[]) => {
    onChange({ ...skills, [key]: items })
  }

  const addToCategory = (key: keyof SkillsData, tag: string) => {
    const arr = skills[key]
    if (!arr.includes(tag)) updateCategory(key, [...arr, tag])
  }

  const removeFromCategory = (key: keyof SkillsData, tag: string) => {
    updateCategory(key, skills[key].filter((t) => t !== tag))
  }

  const handleSuggest = () => {
    setSuggesting(true)
    setTimeout(() => {
      const next = { ...skills }
      for (const [key, suggested] of Object.entries(SUGGESTED_SKILLS)) {
        const k = key as keyof SkillsData
        const existing = new Set(next[k])
        for (const s of suggested) {
          if (!existing.has(s)) {
            next[k] = [...next[k], s]
            existing.add(s)
          }
        }
      }
      onChange(next)
      setSuggesting(false)
    }, 1000)
  }

  return (
    <div className="kodnest-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
        <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)' }}>Skills</h3>
        <button
          type="button"
          className="kodnest-btn kodnest-btn--secondary kodnest-status-btn"
          onClick={handleSuggest}
          disabled={suggesting}
        >
          {suggesting ? 'Adding…' : '✨ Suggest Skills'}
        </button>
      </div>
      {CATEGORIES.map(({ key, label }) => (
        <div key={key} style={{ marginBottom: 'var(--space-2)' }}>
          <div style={{ fontSize: 'var(--text-small)', fontWeight: 500, marginBottom: 'var(--space-1)', color: 'var(--color-muted)' }}>
            {label} ({skills[key].length})
          </div>
          <TagInput
            tags={skills[key]}
            onAdd={(t) => addToCategory(key, t)}
            onRemove={(t) => removeFromCategory(key, t)}
            placeholder="Type skill and press Enter"
          />
        </div>
      ))}
    </div>
  )
}
