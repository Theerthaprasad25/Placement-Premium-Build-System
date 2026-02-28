import { useState } from 'react'
import type { JobListing, JobStatus } from '@/types/jobs'
import {
  getSavedJobIds,
  saveJob,
  removeSavedJob,
  getJobStatus,
  setJobStatus,
  VALID_STATUSES,
} from '@/lib/jobStorage'
import { computeMatchScore, formatPosted } from '@/lib/jobMatching'
import { useJobs } from '@/context/JobsContext'

interface JobCardProps {
  job: JobListing
  isSavedPage?: boolean
  onRemove?: () => void
}

function getMatchBadgeClass(score: number): string {
  if (score >= 80) return 'bg-green-100 text-green-800'
  if (score >= 60) return 'bg-blue-100 text-blue-800'
  if (score >= 40) return 'bg-yellow-100 text-yellow-800'
  return 'bg-gray-100 text-gray-600'
}

function getStatusBadgeClass(status: JobStatus): string {
  if (status === 'Applied') return 'bg-blue-100 text-blue-800'
  if (status === 'Rejected') return 'bg-red-100 text-red-800'
  if (status === 'Selected') return 'bg-green-100 text-green-800'
  return 'bg-gray-100 text-gray-600'
}

export default function JobCard({ job, isSavedPage, onRemove }: JobCardProps) {
  const { preferencesForMatch } = useJobs()
  const savedIds = getSavedJobIds()
  const saved = savedIds.includes(job.id)
  const [status, setStatusState] = useState<JobStatus>(() => getJobStatus(job.id))
  const [showModal, setShowModal] = useState(false)

  const matchScore = preferencesForMatch ? computeMatchScore(job, preferencesForMatch) : 0

  const handleSave = () => {
    if (saved) {
      removeSavedJob(job.id)
      onRemove?.()
    } else {
      saveJob(job.id)
    }
  }

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value as JobStatus
    if (VALID_STATUSES.includes(newStatus)) {
      setJobStatus(job.id, newStatus, job)
      setStatusState(newStatus)
    }
  }

  return (
    <>
      <article className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-semibold text-gray-900 text-lg">{job.title}</h3>
          <div className="flex gap-2 flex-shrink-0">
            {preferencesForMatch && (
              <span className={`px-2 py-0.5 rounded text-sm font-medium ${getMatchBadgeClass(matchScore)}`}>
                {matchScore}%
              </span>
            )}
            <span className="px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-600">{job.source}</span>
          </div>
        </div>
        <p className="text-gray-700 font-medium mb-1">{job.company}</p>
        <p className="text-sm text-gray-500 mb-1">
          {job.location} · {job.mode}
        </p>
        <p className="text-sm text-gray-500 mb-1">Experience: {job.experience}</p>
        <p className="text-sm text-gray-600 mb-2">{job.salaryRange}</p>
        <p className="text-xs text-gray-400 mb-3">{formatPosted(job.postedDaysAgo)}</p>

        <div className="mb-3">
          <label className="block text-xs font-medium text-gray-500 mb-1">Status</label>
          <select
            value={status}
            onChange={handleStatusChange}
            className={`w-full px-2 py-1.5 rounded border text-sm ${getStatusBadgeClass(status)}`}
          >
            {VALID_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="px-3 py-1.5 rounded-lg border border-primary text-primary text-sm font-medium hover:bg-primary/5"
          >
            View
          </button>
          <button
            type="button"
            onClick={handleSave}
            className={`px-3 py-1.5 rounded-lg border text-sm font-medium ${
              saved ? 'border-green-500 text-green-600 bg-green-50' : 'border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {isSavedPage ? 'Remove' : saved ? 'Saved' : 'Save'}
          </button>
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-hover"
          >
            Apply
          </a>
        </div>
      </article>

      {showModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-semibold text-gray-900">{job.title}</h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
              >
                ×
              </button>
            </div>
            <p className="text-gray-700 font-medium mb-2">{job.company}</p>
            <p className="text-sm text-gray-500 mb-4">
              {job.location} · {job.mode} · {job.experience}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {job.skills.map((s) => (
                <span key={s} className="px-2 py-1 bg-gray-100 rounded text-sm">
                  {s}
                </span>
              ))}
            </div>
            <p className="text-gray-600 text-sm mb-4">{job.description}</p>
            <a
              href={job.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 rounded-lg bg-primary text-white font-medium hover:bg-primary-hover"
            >
              Apply
            </a>
          </div>
        </div>
      )}
    </>
  )
}
