import type { JobListing } from '@/types/jobs'
import type { JobPreferences } from '@/types/jobs'
import { JOBS_DATA } from '@/lib/jobsData'
import { computeMatchScore } from '@/lib/jobMatching'
import { getTodayDateString, getDigestStorageKey } from '@/lib/jobStorage'

export function generateDigest(prefs: JobPreferences): { date: string; jobs: (JobListing & { _matchScore?: number })[] } {
  const scored = JOBS_DATA.map((j) => ({
    ...j,
    _matchScore: computeMatchScore(j, prefs),
  }))
  scored.sort((a, b) => {
    const diff = (b._matchScore ?? 0) - (a._matchScore ?? 0)
    if (diff !== 0) return diff
    return (a.postedDaysAgo ?? 99) - (b.postedDaysAgo ?? 99)
  })
  const top10 = scored.slice(0, 10)
  const payload = { date: getTodayDateString(), jobs: top10 }
  try {
    localStorage.setItem(getDigestStorageKey(getTodayDateString()), JSON.stringify(payload))
  } catch {
    // ignore
  }
  return payload
}

export function getDigestForToday(): { date: string; jobs: (JobListing & { _matchScore?: number })[] } | null {
  try {
    const raw = localStorage.getItem(getDigestStorageKey(getTodayDateString()))
    const parsed = raw ? JSON.parse(raw) : null
    return parsed?.jobs?.length ? parsed : null
  } catch {
    return null
  }
}

/** Generate digest without preferences — top 10 by newest first */
export function generateDigestWithoutPreferences(): { date: string; jobs: (JobListing & { _matchScore?: number })[] } {
  const scored = JOBS_DATA.map((j) => ({
    ...j,
    _matchScore: 0,
  }))
  scored.sort((a, b) => (a.postedDaysAgo ?? 99) - (b.postedDaysAgo ?? 99))
  const top10 = scored.slice(0, 10)
  const payload = { date: getTodayDateString(), jobs: top10 }
  try {
    localStorage.setItem(getDigestStorageKey(getTodayDateString()), JSON.stringify(payload))
  } catch {
    // ignore
  }
  return payload
}

export function getOrGenerateDigest(prefs: JobPreferences | null): { date: string; jobs: (JobListing & { _matchScore?: number })[] } {
  const existing = getDigestForToday()
  if (existing) return existing
  if (prefs) return generateDigest(prefs)
  return generateDigestWithoutPreferences()
}
