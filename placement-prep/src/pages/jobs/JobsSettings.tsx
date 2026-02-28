import { useState, useEffect } from 'react'
import { JOBS_DATA } from '@/lib/jobsData'
import { useJobs } from '@/context/JobsContext'
import { DEFAULT_PREFS } from '@/lib/jobPreferences'
import type { JobListing } from '@/types/jobs'

function getUniqueValues(jobs: JobListing[], key: keyof JobListing): string[] {
  const seen = new Set<string>()
  jobs.forEach((j) => {
    const v = j[key]
    if (v && typeof v === 'string') seen.add(v)
  })
  return Array.from(seen).sort()
}

export default function JobsSettings() {
  const { preferences, setPreferences } = useJobs()
  const prefs = preferences ?? DEFAULT_PREFS

  const [roleKeywords, setRoleKeywords] = useState(prefs.roleKeywords)
  const [preferredLocations, setPreferredLocations] = useState<string[]>(prefs.preferredLocations)
  const [preferredMode, setPreferredMode] = useState<string[]>(prefs.preferredMode)
  const [experienceLevel, setExperienceLevel] = useState(prefs.experienceLevel)
  const [skills, setSkills] = useState(prefs.skills)
  const [minMatchScore, setMinMatchScore] = useState(prefs.minMatchScore)

  useEffect(() => {
    if (preferences) {
      setRoleKeywords(preferences.roleKeywords)
      setPreferredLocations(preferences.preferredLocations)
      setPreferredMode(preferences.preferredMode)
      setExperienceLevel(preferences.experienceLevel)
      setSkills(preferences.skills)
      setMinMatchScore(preferences.minMatchScore)
    }
  }, [preferences])

  const locations = getUniqueValues(JOBS_DATA, 'location')
  const experiences = getUniqueValues(JOBS_DATA, 'experience')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setPreferences({
      roleKeywords,
      preferredLocations,
      preferredMode,
      experienceLevel,
      skills,
      minMatchScore,
    })
  }

  const toggleLocation = (loc: string) => {
    setPreferredLocations((prev) =>
      prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc]
    )
  }

  const toggleMode = (mode: string) => {
    setPreferredMode((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    )
  }

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-2">Job Preferences</h1>
      <p className="text-gray-500 mb-6">Configure your job preferences for better matching.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="role-keywords" className="block text-sm font-medium text-gray-700 mb-1">
            Role keywords
          </label>
          <input
            id="role-keywords"
            type="text"
            value={roleKeywords}
            onChange={(e) => setRoleKeywords(e.target.value)}
            placeholder="e.g. SDE Intern, React Developer (comma-separated)"
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Preferred locations</label>
          <div className="flex flex-wrap gap-2">
            {locations.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => toggleLocation(loc)}
                className={`px-3 py-1.5 rounded-lg border text-sm ${
                  preferredLocations.includes(loc)
                    ? 'bg-primary text-white border-primary'
                    : 'border-gray-300 hover:bg-gray-50'
                }`}
              >
                {loc}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-1">Click to toggle selection</p>
        </div>

        <div>
          <span className="block text-sm font-medium text-gray-700 mb-1">Preferred mode</span>
          <div className="flex gap-4">
            {['Remote', 'Hybrid', 'Onsite'].map((m) => (
              <label key={m} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferredMode.includes(m)}
                  onChange={() => toggleMode(m)}
                />
                <span>{m}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="experience-level" className="block text-sm font-medium text-gray-700 mb-1">
            Experience level
          </label>
          <select
            id="experience-level"
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg"
          >
            <option value="">Any</option>
            {experiences.map((e) => (
              <option key={e} value={e}>{e}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-1">
            Skills
          </label>
          <input
            id="skills"
            type="text"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="e.g. React, Python, Java (comma-separated)"
            className="w-full px-3 py-2 border rounded-lg"
          />
        </div>

        <div>
          <label htmlFor="min-match-score" className="block text-sm font-medium text-gray-700 mb-1">
            Minimum match score: {minMatchScore}
          </label>
          <input
            id="min-match-score"
            type="range"
            min={0}
            max={100}
            value={minMatchScore}
            onChange={(e) => setMinMatchScore(parseInt(e.target.value, 10))}
            className="w-full"
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-primary text-white font-medium hover:bg-primary-hover"
        >
          Save preferences
        </button>
      </form>
    </div>
  )
}
