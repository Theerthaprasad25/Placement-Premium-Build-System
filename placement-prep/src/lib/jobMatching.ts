import type { JobListing, JobPreferences } from '@/types/jobs'

/**
 * Match score: +25 roleKeyword in title, +15 in description
 * +15 location, +10 mode, +10 experience, +15 skills overlap
 * +5 postedDaysAgo<=2, +5 LinkedIn. Cap at 100.
 */
export function computeMatchScore(job: JobListing, prefs: JobPreferences | null): number {
  if (!prefs) return 0
  let score = 0

  const roleKeywords = (prefs.roleKeywords || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
  const title = (job.title || '').toLowerCase()
  const desc = (job.description || '').toLowerCase()

  if (roleKeywords.length > 0) {
    if (roleKeywords.some((kw) => title.includes(kw))) score += 25
    if (roleKeywords.some((kw) => desc.includes(kw))) score += 15
  }

  const prefLocs = prefs.preferredLocations || []
  if (prefLocs.length > 0 && job.location && prefLocs.includes(job.location)) score += 15

  const prefModes = prefs.preferredMode || []
  if (prefModes.length > 0 && job.mode && prefModes.includes(job.mode)) score += 10

  if (prefs.experienceLevel && job.experience === prefs.experienceLevel) score += 10

  const userSkills = (prefs.skills || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
  const jobSkills = (job.skills || []).map((s) => String(s).toLowerCase())
  if (userSkills.length > 0 && jobSkills.length > 0) {
    const overlap = userSkills.some((us) =>
      jobSkills.some((js) => js.includes(us) || us.includes(js))
    )
    if (overlap) score += 15
  }

  if ((job.postedDaysAgo ?? 99) <= 2) score += 5
  if ((job.source || '').toLowerCase() === 'linkedin') score += 5

  return Math.min(100, score)
}

export function extractSalaryForSort(salaryRange: string): number {
  if (!salaryRange) return 0
  const s = String(salaryRange)
  const match = s.match(/₹(\d+)/) || s.match(/(\d+)\s*[–\-]\s*(\d+)/) || s.match(/(\d+)\s*LPA/)
  if (match) {
    if (s.includes('LPA')) return parseInt(match[1], 10) || 0
    if (s.includes('₹')) return parseInt(match[1], 10) || 0
    return parseInt(match[1], 10) || 0
  }
  return 0
}

export function formatPosted(days: number): string {
  if (days === 0) return 'Today'
  if (days === 1) return '1 day ago'
  return `${days} days ago`
}
