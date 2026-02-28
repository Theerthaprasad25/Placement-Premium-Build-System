const PREFIX = 'rb_step_'
const PROOF_KEY = 'rb_proof'

export function getArtifact(step: number): string {
  try {
    return localStorage.getItem(`${PREFIX}${step}_artifact`) ?? ''
  } catch {
    return ''
  }
}

export function setArtifact(step: number, value: string): void {
  try {
    localStorage.setItem(`${PREFIX}${step}_artifact`, value)
  } catch {
    // ignore
  }
}

export function hasArtifact(step: number): boolean {
  const v = getArtifact(step)
  return typeof v === 'string' && v.trim().length > 0
}

export function getProofLinks(): { lovable: string; github: string; deploy: string } {
  try {
    const raw = localStorage.getItem(PROOF_KEY)
    if (!raw) return { lovable: '', github: '', deploy: '' }
    const parsed = JSON.parse(raw) as { lovable?: string; github?: string; deploy?: string }
    return {
      lovable: String(parsed?.lovable ?? ''),
      github: String(parsed?.github ?? ''),
      deploy: String(parsed?.deploy ?? ''),
    }
  } catch {
    return { lovable: '', github: '', deploy: '' }
  }
}

export function setProofLinks(links: { lovable: string; github: string; deploy: string }): void {
  try {
    localStorage.setItem(PROOF_KEY, JSON.stringify(links))
  } catch {
    // ignore
  }
}

export const RB_STEPS = [
  { path: '01-problem', title: 'Problem', stepNum: 1 },
  { path: '02-market', title: 'Market', stepNum: 2 },
  { path: '03-architecture', title: 'Architecture', stepNum: 3 },
  { path: '04-hld', title: 'HLD', stepNum: 4 },
  { path: '05-lld', title: 'LLD', stepNum: 5 },
  { path: '06-build', title: 'Build', stepNum: 6 },
  { path: '07-test', title: 'Test', stepNum: 7 },
  { path: '08-ship', title: 'Ship', stepNum: 8 },
] as const
