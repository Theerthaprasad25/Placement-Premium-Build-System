import { useState } from 'react'
import { JOBS_DATA } from '@/lib/jobsData'
import { getSavedJobIds } from '@/lib/jobStorage'
import JobCard from '@/components/jobs/JobCard'

export default function JobsSaved() {
  const [savedIds, setSavedIds] = useState<string[]>(() => getSavedJobIds())
  const savedJobs = savedIds.map((id) => JOBS_DATA.find((j) => j.id === id)).filter(Boolean) as typeof JOBS_DATA

  const refreshList = () => setSavedIds(getSavedJobIds())

  if (savedJobs.length === 0) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-4">Saved Jobs</h1>
        <div className="py-12 text-center bg-gray-50 rounded-xl border border-gray-200">
          <h2 className="text-lg font-medium text-gray-700 mb-2">No saved jobs</h2>
          <p className="text-gray-500">Jobs you save for later will appear here.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Saved Jobs</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {savedJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isSavedPage
            onRemove={refreshList}
          />
        ))}
      </div>
    </div>
  )
}
