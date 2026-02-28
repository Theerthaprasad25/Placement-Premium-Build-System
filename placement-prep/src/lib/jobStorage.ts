import type { JobListing, JobStatus, JobStatusUpdate } from '@/types/jobs'

const SAVED_KEY = 'job-tracker-saved'
const STATUS_KEY = 'jobTrackerStatus'
const STATUS_UPDATES_KEY = 'jobTrackerStatusUpdates'
const DIGEST_PREFIX = 'jobTrackerDigest_'

export const VALID_STATUSES: JobStatus[] = ['Not Applied', 'Applied', 'Rejected', 'Selected']

export function getSavedJobIds(): string[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveJob(id: string): void {
  const ids = getSavedJobIds()
  if (!ids.includes(id)) {
    ids.push(id)
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(ids))
    } catch {
      // ignore
    }
  }
}

export function removeSavedJob(id: string): void {
  const ids = getSavedJobIds().filter((x) => x !== id)
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(ids))
  } catch {
    // ignore
  }
}

export function getJobStatusMap(): Record<string, JobStatus> {
  try {
    const raw = localStorage.getItem(STATUS_KEY)
    const obj = raw ? JSON.parse(raw) : {}
    return typeof obj === 'object' ? obj : {}
  } catch {
    return {}
  }
}

export function getJobStatus(jobId: string): JobStatus {
  const map = getJobStatusMap()
  const s = map[jobId]
  return VALID_STATUSES.includes(s) ? s : 'Not Applied'
}

export function setJobStatus(jobId: string, status: JobStatus, job?: JobListing): void {
  if (!VALID_STATUSES.includes(status)) return
  const map = getJobStatusMap()
  map[jobId] = status
  try {
    localStorage.setItem(STATUS_KEY, JSON.stringify(map))
  } catch {
    // ignore
  }
  if (status !== 'Not Applied' && job) {
    let updates: JobStatusUpdate[] = []
    try {
      const raw = localStorage.getItem(STATUS_UPDATES_KEY)
      updates = raw ? JSON.parse(raw) : []
      if (!Array.isArray(updates)) updates = []
    } catch {
      // ignore
    }
    updates.unshift({
      jobId,
      title: job.title || '',
      company: job.company || '',
      status,
      dateChanged: new Date().toISOString(),
    })
    updates = updates.slice(0, 50)
    try {
      localStorage.setItem(STATUS_UPDATES_KEY, JSON.stringify(updates))
    } catch {
      // ignore
    }
  }
}

export function getStatusUpdates(): JobStatusUpdate[] {
  try {
    const raw = localStorage.getItem(STATUS_UPDATES_KEY)
    const arr = raw ? JSON.parse(raw) : []
    return Array.isArray(arr) ? arr : []
  } catch {
    return []
  }
}

export function getTodayDateString(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function getDigestStorageKey(dateStr: string): string {
  return DIGEST_PREFIX + dateStr
}
