import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { ResumeData } from '@/types/resume'
import { SAMPLE_DATA } from '@/lib/sampleData'
import { loadResumeData, saveResumeData } from '@/lib/resumeStorage'

export const EMPTY_DATA: ResumeData = {
  personal: { name: '', email: '', phone: '', location: '' },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skills: { technical: [], soft: [], tools: [] },
  github: '',
  linkedin: '',
}

const ResumeContext = createContext<{
  data: ResumeData
  setData: React.Dispatch<React.SetStateAction<ResumeData>>
} | null>(null)

function isSampleData(stored: ResumeData): boolean {
  return stored?.personal?.name === SAMPLE_DATA.personal.name &&
    stored?.personal?.email === SAMPLE_DATA.personal.email &&
    stored?.summary === SAMPLE_DATA.summary
}

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<ResumeData>(() => {
    const stored = loadResumeData()
    if (!stored) return EMPTY_DATA
    if (isSampleData(stored)) return EMPTY_DATA
    return stored
  })

  useEffect(() => {
    saveResumeData(data)
  }, [data])

  return (
    <ResumeContext.Provider value={{ data, setData }}>
      {children}
    </ResumeContext.Provider>
  )
}

export function useResume() {
  const ctx = useContext(ResumeContext)
  if (!ctx) throw new Error('useResume must be used within ResumeProvider')
  return ctx
}

export function useLoadSample() {
  const { setData } = useResume()
  return () => setData(SAMPLE_DATA)
}

export function useReset() {
  const { setData } = useResume()
  return () => setData(EMPTY_DATA)
}
