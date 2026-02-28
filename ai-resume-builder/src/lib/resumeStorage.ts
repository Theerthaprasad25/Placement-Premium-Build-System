import type { ResumeData, SkillsData, ProjectEntry } from '@/types/resume'

const STORAGE_KEY = 'resumeBuilderData'

function ensureIds<T extends { id?: string }>(items: T[], prefix: string): T[] {
  return items.map((item, i) => ({
    ...item,
    id: item.id || `${prefix}-${i}-${Date.now()}`,
  }))
}

function migrateSkills(skills: unknown): SkillsData {
  if (skills && typeof skills === 'object' && 'technical' in skills && Array.isArray((skills as SkillsData).technical)) {
    const s = skills as SkillsData
    return {
      technical: Array.isArray(s.technical) ? s.technical : [],
      soft: Array.isArray(s.soft) ? s.soft : [],
      tools: Array.isArray(s.tools) ? s.tools : [],
    }
  }
  if (typeof skills === 'string' && skills.trim()) {
    const items = skills.split(/[,;]/).map((x) => x.trim()).filter(Boolean)
    return { technical: items, soft: [], tools: [] }
  }
  return { technical: [], soft: [], tools: [] }
}

function migrateProject(p: unknown): ProjectEntry {
  const raw = p as Record<string, unknown>
  const id = String(raw?.id ?? genId())
  const name = String(raw?.name ?? raw?.title ?? '')
  const description = String(raw?.description ?? '')
  const link = String(raw?.link ?? '')
  const techStack = Array.isArray(raw?.techStack) ? (raw.techStack as string[]) : []
  let liveUrl = String(raw?.liveUrl ?? '')
  let githubUrl = String(raw?.githubUrl ?? '')
  if (link) {
    if (link.includes('github')) githubUrl = link
    else liveUrl = link
  }
  return { id, name, description, techStack, liveUrl, githubUrl }
}

function genId() {
  return Math.random().toString(36).slice(2, 11)
}

export function loadResumeData(): ResumeData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Record<string, unknown>
    if (!parsed || typeof parsed !== 'object') return null

    const projects = Array.isArray(parsed.projects) ? parsed.projects.map(migrateProject) : []
    return {
      personal: (parsed.personal as ResumeData['personal']) ?? { name: '', email: '', phone: '', location: '' },
      summary: String(parsed.summary ?? ''),
      education: ensureIds(Array.isArray(parsed.education) ? parsed.education : [], 'edu'),
      experience: ensureIds(Array.isArray(parsed.experience) ? parsed.experience : [], 'exp'),
      projects: ensureIds(projects, 'proj'),
      skills: migrateSkills(parsed.skills),
      github: String(parsed.github ?? ''),
      linkedin: String(parsed.linkedin ?? ''),
    }
  } catch {
    return null
  }
}

export function saveResumeData(data: ResumeData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // ignore
  }
}
