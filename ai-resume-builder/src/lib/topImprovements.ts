import type { ResumeData } from '@/types/resume'

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length
}

function hasNumberInText(text: string): boolean {
  return /\d|%|k\b|K\b|x\b|X\b/i.test(text)
}

function skillsCount(skills: ResumeData['skills']): number {
  return skills.technical.length + skills.soft.length + skills.tools.length
}

export function getTopImprovements(data: ResumeData): string[] {
  const improvements: string[] = []
  const skillCount = skillsCount(data.skills)

  if (data.projects.length < 2) {
    improvements.push(
      data.projects.length === 0
        ? 'Add at least 2 projects to strengthen your profile.'
        : 'Add one more project (target 2+).'
    )
  }

  const hasNumbers =
    data.experience.some((e) => hasNumberInText(e.details)) ||
    data.projects.some((p) => hasNumberInText(p.description) || hasNumberInText(p.name))
  if (!hasNumbers && (data.experience.length > 0 || data.projects.length > 0)) {
    improvements.push('Add measurable impact (numbers, %, etc.) in experience or project bullets.')
  }

  const summaryWords = wordCount(data.summary)
  if (summaryWords < 40 && data.summary.trim()) {
    improvements.push('Expand your summary (target 40+ words for stronger impact).')
  } else if (summaryWords < 40 && !data.summary.trim()) {
    improvements.push('Write a summary of 40+ words.')
  }

  if (skillCount < 8) {
    improvements.push(
      skillCount === 0
        ? 'Add 8+ skills to improve ATS match.'
        : `Expand skills (target 8+, currently ${skillCount}).`
    )
  }

  if (data.experience.length === 0) {
    improvements.push('Add internship or project work as experience.')
  }

  return improvements.slice(0, 3)
}
