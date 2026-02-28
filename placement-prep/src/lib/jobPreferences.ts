import type { JobPreferences } from '@/types/jobs'

const STORAGE_KEY = 'jobTrackerPreferences'

export const DEFAULT_PREFS: JobPreferences = {
  roleKeywords: '',
  preferredLocations: [],
  preferredMode: [],
  experienceLevel: '',
  skills: '',
  minMatchScore: 40,
}

export function getJobPreferences(): JobPreferences | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const p = JSON.parse(raw)
    return {
      roleKeywords: p.roleKeywords ?? '',
      preferredLocations: Array.isArray(p.preferredLocations) ? p.preferredLocations : [],
      preferredMode: Array.isArray(p.preferredMode) ? p.preferredMode : [],
      experienceLevel: p.experienceLevel ?? '',
      skills: p.skills ?? '',
      minMatchScore: typeof p.minMatchScore === 'number' ? Math.max(0, Math.min(100, p.minMatchScore)) : 40,
    }
  } catch {
    return null
  }
}

export function saveJobPreferences(prefs: JobPreferences): JobPreferences {
  const p = {
    roleKeywords: String(prefs.roleKeywords ?? '').trim(),
    preferredLocations: Array.isArray(prefs.preferredLocations) ? prefs.preferredLocations : [],
    preferredMode: Array.isArray(prefs.preferredMode) ? prefs.preferredMode : [],
    experienceLevel: String(prefs.experienceLevel ?? '').trim(),
    skills: String(prefs.skills ?? '').trim(),
    minMatchScore: Math.max(0, Math.min(100, Number(prefs.minMatchScore) || 40)),
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
  } catch {
    // ignore
  }
  return p
}

export function hasJobPreferences(): boolean {
  return getJobPreferences() !== null
}
