import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getStatusUpdates, getTodayDateString, getDigestStorageKey } from '@/lib/jobStorage'
import { getOrGenerateDigest } from '@/lib/jobDigest'
import { useJobs } from '@/context/JobsContext'
import type { JobListing } from '@/types/jobs'

function getMatchBadgeClass(score: number): string {
  if (score >= 80) return 'bg-green-100 text-green-800'
  if (score >= 60) return 'bg-blue-100 text-blue-800'
  if (score >= 40) return 'bg-yellow-100 text-yellow-800'
  return 'bg-gray-100 text-gray-600'
}

function formatDigestAsPlainText(jobs: (JobListing & { _matchScore?: number })[], hasPrefs: boolean): string {
  const lines = ['Top 10 Jobs For You — 9AM Digest', getTodayDateString(), '']
  jobs.forEach((j, i) => {
    lines.push(`${i + 1}. ${j.title || ''} @ ${j.company || ''}`)
    lines.push(`   ${j.location || ''} · ${j.experience || ''} · Match: ${j._matchScore ?? 0}%`)
    lines.push(`   ${j.applyUrl || ''}`)
    lines.push('')
  })
  lines.push(hasPrefs ? 'This digest was generated based on your preferences.' : 'Set preferences for a personalized digest.')
  return lines.join('\n')
}

export default function JobsDigest() {
  const { hasPreferences, preferences } = useJobs()
  const [digestData, setDigestData] = useState<{ date: string; jobs: (JobListing & { _matchScore?: number })[] } | null>(null)
  const [copied, setCopied] = useState(false)
  const updates = getStatusUpdates()
  const formattedDate = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  const handleGenerate = () => {
    const data = getOrGenerateDigest(preferences)
    setDigestData(data)
  }

  const handleCopy = () => {
    if (!digestData?.jobs?.length) return
    const text = formatDigestAsPlainText(digestData.jobs, hasPreferences)
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }).catch(() => setCopied(false))
  }

  const [initialDigest] = useState(() => {
    try {
      const key = getDigestStorageKey(getTodayDateString())
      const raw = localStorage.getItem(key)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed?.jobs?.length) return parsed
      }
    } catch {
      // ignore
    }
    return null
  })
  const data = digestData ?? initialDigest

  return (
    <div className="p-6">
      {!hasPreferences && (
        <div className="mb-4 p-3 rounded-lg bg-amber-50 border border-amber-200">
          <p className="text-sm text-amber-800">
            Set preferences in{' '}
            <Link to="/jobs/settings" className="underline font-medium">
              Settings
            </Link>{' '}
            for a personalized digest with match scores.
          </p>
        </div>
      )}
      <p className="text-sm text-gray-500 mb-4">Demo Mode: Daily 9AM trigger simulated manually.</p>
      <button
        type="button"
        onClick={handleGenerate}
        className="mb-6 px-4 py-2 rounded-lg bg-primary text-white font-medium hover:bg-primary-hover"
      >
        Generate Today&apos;s 9AM Digest (Simulated)
      </button>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        {updates.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Recent Status Updates</h2>
            <div className="space-y-2">
              {updates.slice(0, 10).map((u, i) => (
                <div key={i} className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-medium">{u.title}</span>
                  <span className="text-gray-500">{u.company}</span>
                  <span className={`px-2 py-0.5 rounded text-xs ${
                    u.status === 'Applied' ? 'bg-blue-100 text-blue-800' :
                    u.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                    u.status === 'Selected' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {u.status}
                  </span>
                  <span className="text-gray-400">{new Date(u.dateChanged).toLocaleDateString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {!data ? (
          <div>
            <p className="text-gray-600 mb-1">Your personalized job summary will be delivered here each morning at 9AM.</p>
            <p className="text-sm text-gray-500">Click the button above to generate your digest.</p>
          </div>
        ) : !data.jobs?.length ? (
          <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-2">No matching roles today</h2>
            <p className="text-gray-500">Check again tomorrow.</p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h1 className="text-xl font-semibold text-gray-900">Top 10 Jobs For You — 9AM Digest</h1>
              <p className="text-gray-500">{formattedDate}</p>
            </div>
            <div className="space-y-4 mb-6">
              {data.jobs.map((j: JobListing & { _matchScore?: number }) => (
                <div key={j.id} className="p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-semibold text-gray-900">{j.title}</h3>
                  <p className="text-gray-600">{j.company}</p>
                  <p className="text-sm text-gray-500">{j.location} · {j.experience}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-sm font-medium ${getMatchBadgeClass(j._matchScore ?? 0)}`}>
                      {j._matchScore ?? 0}%
                    </span>
                    <a
                      href={j.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-hover"
                    >
                      Apply
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-2">
                {hasPreferences
                  ? 'This digest was generated based on your preferences.'
                  : 'Set preferences in Settings for a personalized digest.'}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-lg border border-gray-300 text-sm font-medium hover:bg-gray-50"
                >
                  {copied ? 'Copied!' : 'Copy Digest to Clipboard'}
                </button>
                <a
                  href={`mailto:?subject=${encodeURIComponent('My 9AM Job Digest')}&body=${encodeURIComponent(formatDigestAsPlainText(data.jobs, hasPreferences))}`}
                  className="px-3 py-1.5 rounded-lg border border-gray-300 text-sm font-medium hover:bg-gray-50"
                >
                  Create Email Draft
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
