export interface JobListing {
  id: string
  title: string
  company: string
  location: string
  mode: string
  experience: string
  skills: string[]
  source: string
  postedDaysAgo: number
  salaryRange: string
  applyUrl: string
  description: string
}

export interface JobPreferences {
  roleKeywords: string
  preferredLocations: string[]
  preferredMode: string[]
  experienceLevel: string
  skills: string
  minMatchScore: number
}

export type JobStatus = 'Not Applied' | 'Applied' | 'Rejected' | 'Selected'

export interface JobStatusUpdate {
  jobId: string
  title: string
  company: string
  status: JobStatus
  dateChanged: string
}
