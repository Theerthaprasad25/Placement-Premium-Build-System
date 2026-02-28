import type { ResumeData } from '@/types/resume'

const ACTION_VERBS = [
  'built', 'led', 'designed', 'improved', 'developed', 'created', 'managed',
  'implemented', 'achieved', 'delivered', 'launched', 'optimized', 'reduced',
  'increased', 'established', 'coordinated', 'automated', 'streamlined',
  'building', 'leading', 'designing', 'improving', 'developing', 'creating',
]

function skillsCount(skills: ResumeData['skills']): number {
  return skills.technical.length + skills.soft.length + skills.tools.length
}

function hasActionVerbs(text: string): boolean {
  const lower = text.toLowerCase()
  return ACTION_VERBS.some((v) => lower.includes(v))
}

function hasExperienceWithBullets(data: ResumeData): boolean {
  return data.experience.some((e) => (e.details || '').trim().length > 0)
}

export function computeAtsScore(data: ResumeData): number {
  let score = 0

  if ((data.personal.name || '').trim()) score += 10
  if ((data.personal.email || '').trim()) score += 10
  if ((data.summary || '').trim().length > 50) score += 10
  if (hasExperienceWithBullets(data)) score += 15
  if (data.education.length >= 1) score += 10
  if (skillsCount(data.skills) >= 5) score += 10
  if (data.projects.length >= 1) score += 10
  if ((data.personal.phone || '').trim()) score += 5
  if ((data.linkedin || '').trim()) score += 5
  if ((data.github || '').trim()) score += 5
  if (hasActionVerbs(data.summary || '')) score += 10

  return Math.min(100, score)
}

export type AtsSuggestion = { text: string; points: number }

export function getAtsSuggestions(data: ResumeData): AtsSuggestion[] {
  const suggestions: AtsSuggestion[] = []

  if (!(data.personal.name || '').trim()) suggestions.push({ text: 'Add your name', points: 10 })
  if (!(data.personal.email || '').trim()) suggestions.push({ text: 'Add your email', points: 10 })
  if ((data.summary || '').trim().length <= 50) {
    suggestions.push({ text: 'Add a professional summary (50+ characters)', points: 10 })
  }
  if (!hasExperienceWithBullets(data)) {
    suggestions.push({ text: 'Add at least 1 experience entry with bullet points', points: 15 })
  }
  if (data.education.length < 1) suggestions.push({ text: 'Add at least 1 education entry', points: 10 })
  if (skillsCount(data.skills) < 5) {
    suggestions.push({ text: 'Add at least 5 skills', points: 10 })
  }
  if (data.projects.length < 1) suggestions.push({ text: 'Add at least 1 project', points: 10 })
  if (!(data.personal.phone || '').trim()) suggestions.push({ text: 'Add your phone number', points: 5 })
  if (!(data.linkedin || '').trim()) suggestions.push({ text: 'Add your LinkedIn URL', points: 5 })
  if (!(data.github || '').trim()) suggestions.push({ text: 'Add your GitHub URL', points: 5 })
  if (!hasActionVerbs(data.summary || '')) {
    if ((data.summary || '').trim()) {
      suggestions.push({ text: 'Add action verbs to your summary (built, led, designed, improved, etc.)', points: 10 })
    }
  }

  return suggestions
}

export function getAtsLabel(score: number): string {
  if (score <= 40) return 'Needs Work'
  if (score <= 70) return 'Getting There'
  return 'Strong Resume'
}

export function getAtsColor(score: number): string {
  if (score <= 40) return '#dc2626' // red
  if (score <= 70) return '#d97706' // amber
  return '#16a34a' // green
}
