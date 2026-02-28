import type { ResumeData } from '@/types/resume'

export function resumeToPlainText(data: ResumeData): string {
  const lines: string[] = []

  lines.push(data.personal.name || 'Your Name')
  lines.push('')
  const contact = [data.personal.email, data.personal.phone, data.personal.location]
    .filter(Boolean)
    .join(' · ')
  if (contact) lines.push(contact)
  lines.push('')

  if (data.summary) {
    lines.push('Summary')
    lines.push(data.summary)
    lines.push('')
  }

  if (data.education.length > 0) {
    lines.push('Education')
    for (const e of data.education) {
      lines.push(`${e.school || 'School'}`)
      lines.push(`${e.degree}${e.dates ? ` · ${e.dates}` : ''}`)
      if (e.details) lines.push(e.details)
      lines.push('')
    }
  }

  if (data.experience.length > 0) {
    lines.push('Experience')
    for (const e of data.experience) {
      lines.push(`${e.company || 'Company'} — ${e.role || 'Role'}`)
      if (e.dates) lines.push(e.dates)
      if (e.details) lines.push(e.details)
      lines.push('')
    }
  }

  if (data.projects.length > 0) {
    lines.push('Projects')
    for (const p of data.projects) {
      lines.push(p.name || 'Project')
      if (p.description) lines.push(p.description)
      if (p.techStack.length) lines.push(p.techStack.join(', '))
      if (p.liveUrl) lines.push(p.liveUrl)
      if (p.githubUrl) lines.push(p.githubUrl)
      lines.push('')
    }
  }

  const hasSkills =
    data.skills.technical.length > 0 ||
    data.skills.soft.length > 0 ||
    data.skills.tools.length > 0
  if (hasSkills) {
    lines.push('Skills')
    const all = [
      ...data.skills.technical,
      ...data.skills.soft,
      ...data.skills.tools,
    ]
    lines.push(all.join(', '))
    lines.push('')
  }

  if (data.github || data.linkedin) {
    lines.push('Links')
    if (data.github) lines.push(`GitHub: ${data.github}`)
    if (data.linkedin) lines.push(`LinkedIn: ${data.linkedin}`)
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim()
}
