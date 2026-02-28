import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { JobPreferences } from '@/types/jobs'
import { getJobPreferences, saveJobPreferences } from '@/lib/jobPreferences'

type JobsContextValue = {
  preferences: JobPreferences | null
  /** For match scoring; null when user hasn't set preferences */
  preferencesForMatch: JobPreferences | null
  setPreferences: (p: JobPreferences) => void
  hasPreferences: boolean
}

const JobsContext = createContext<JobsContextValue | null>(null)

export function JobsProvider({ children }: { children: ReactNode }) {
  const [preferences, setPrefsState] = useState<JobPreferences | null>(() => getJobPreferences())

  const setPreferences = (p: JobPreferences) => {
    const saved = saveJobPreferences(p)
    setPrefsState(saved)
  }

  useEffect(() => {
    if (preferences) {
      saveJobPreferences(preferences)
    }
  }, [preferences])

  const hasPreferences = preferences !== null

  return (
    <JobsContext.Provider value={{ preferences, preferencesForMatch: preferences, setPreferences, hasPreferences }}>
      {children}
    </JobsContext.Provider>
  )
}

export function useJobs() {
  const ctx = useContext(JobsContext)
  if (!ctx) throw new Error('useJobs must be used within JobsProvider')
  return ctx
}
