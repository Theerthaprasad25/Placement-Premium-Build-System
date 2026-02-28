import type { ResumeData } from '@/types/resume'

export function getExportWarning(data: ResumeData): string | null {
  const missingName = !data.personal.name?.trim()
  const hasProjectOrExperience =
    data.projects.length > 0 || data.experience.length > 0

  if (missingName || !hasProjectOrExperience) {
    return 'Your resume may look incomplete.'
  }
  return null
}
