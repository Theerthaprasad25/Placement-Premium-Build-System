import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { JOBS_DATA } from '@/lib/jobsData'
import { computeMatchScore, extractSalaryForSort } from '@/lib/jobMatching'
import { getJobStatus } from '@/lib/jobStorage'
import { useJobs } from '@/context/JobsContext'
import JobCard from '@/components/jobs/JobCard'
import type { JobListing } from '@/types/jobs'

function getUniqueValues(jobs: JobListing[], key: keyof JobListing): string[] {
  const seen = new Set<string>()
  jobs.forEach((j) => {
    const v = j[key]
    if (v && typeof v === 'string') seen.add(v)
  })
  return Array.from(seen).sort()
}

export default function JobsDashboard() {
  const { preferences, hasPreferences } = useJobs()
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [mode, setMode] = useState('')
  const [experience, setExperience] = useState('')
  const [source, setSource] = useState('')
  const [status, setStatus] = useState('all')
  const [sort, setSort] = useState('latest')
  const [showOnlyMatches, setShowOnlyMatches] = useState(false)

  const locations = useMemo(() => getUniqueValues(JOBS_DATA, 'location'), [])
  const modes = useMemo(() => getUniqueValues(JOBS_DATA, 'mode'), [])
  const experiences = useMemo(() => getUniqueValues(JOBS_DATA, 'experience'), [])
  const sources = useMemo(() => getUniqueValues(JOBS_DATA, 'source'), [])

  type JobWithScore = JobListing & { _matchScore: number }

  const filteredAndSorted = useMemo((): JobWithScore[] => {
    const filtered = JOBS_DATA.filter((j) => {
      if (keyword) {
        const kw = keyword.toLowerCase()
        if (!j.title.toLowerCase().includes(kw) && !j.company.toLowerCase().includes(kw)) return false
      }
      if (location && j.location !== location) return false
      if (mode && j.mode !== mode) return false
      if (experience && j.experience !== experience) return false
      if (source && j.source !== source) return false
      if (status !== 'all' && getJobStatus(j.id) !== status) return false
      return true
    })

    let result: JobWithScore[] = filtered.map((j) => ({
      ...j,
      _matchScore: preferences ? computeMatchScore(j, preferences) : 0,
    }))

    if (showOnlyMatches && preferences) {
      const min = preferences.minMatchScore ?? 40
      result = result.filter((j) => j._matchScore >= min)
    }

    if (sort === 'latest') result.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo)
    else if (sort === 'oldest') result.sort((a, b) => b.postedDaysAgo - a.postedDaysAgo)
    else if (sort === 'match') result.sort((a, b) => b._matchScore - a._matchScore)
    else if (sort === 'salary') result.sort((a, b) => extractSalaryForSort(b.salaryRange) - extractSalaryForSort(a.salaryRange))

    return result
  }, [keyword, location, mode, experience, source, status, sort, showOnlyMatches, preferences])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-gray-900 mb-4">Job Dashboard</h1>

      {!hasPreferences && (
        <div className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-amber-800">
            Set your preferences to activate intelligent matching.{' '}
            <Link to="/jobs/settings" className="underline font-medium">
              Go to Settings
            </Link>
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-6 pb-4 border-b border-gray-200">
        <input
          type="text"
          placeholder="Search title or company"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="px-3 py-2 border rounded-lg min-w-[180px] flex-1"
        />
        <select value={location} onChange={(e) => setLocation(e.target.value)} className="px-3 py-2 border rounded-lg min-w-[120px]">
          <option value="">All locations</option>
          {locations.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
        <select value={mode} onChange={(e) => setMode(e.target.value)} className="px-3 py-2 border rounded-lg min-w-[120px]">
          <option value="">All modes</option>
          {modes.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <select value={experience} onChange={(e) => setExperience(e.target.value)} className="px-3 py-2 border rounded-lg min-w-[120px]">
          <option value="">All experience</option>
          {experiences.map((e) => (
            <option key={e} value={e}>{e}</option>
          ))}
        </select>
        <select value={source} onChange={(e) => setSource(e.target.value)} className="px-3 py-2 border rounded-lg min-w-[120px]">
          <option value="">All sources</option>
          {sources.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="px-3 py-2 border rounded-lg min-w-[120px]">
          <option value="all">All status</option>
          <option value="Not Applied">Not Applied</option>
          <option value="Applied">Applied</option>
          <option value="Rejected">Rejected</option>
          <option value="Selected">Selected</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-3 py-2 border rounded-lg min-w-[120px]">
          <option value="latest">Latest</option>
          <option value="oldest">Oldest</option>
          <option value="match">Match Score</option>
          <option value="salary">Salary</option>
        </select>
        {hasPreferences && (
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={showOnlyMatches} onChange={(e) => setShowOnlyMatches(e.target.checked)} />
            <span className="text-sm">Show only above threshold</span>
          </label>
        )}
      </div>

      {filteredAndSorted.length === 0 ? (
        <div className="py-12 text-center bg-gray-50 rounded-xl border border-gray-200">
          <p className="text-gray-600">
            {showOnlyMatches ? 'No roles match your criteria. Adjust filters or lower threshold.' : 'No jobs match your search.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAndSorted.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  )
}
