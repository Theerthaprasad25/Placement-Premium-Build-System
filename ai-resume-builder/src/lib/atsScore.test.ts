/**
 * ATS Score Calculator - Unit verification
 * Run with: npx tsx src/lib/atsScore.test.ts (if tsx available) or manual check
 */
import { computeAtsScore, getAtsSuggestions, getAtsLabel } from './atsScore'
import type { ResumeData } from '@/types/resume'

const empty: ResumeData = {
  personal: { name: '', email: '', phone: '', location: '' },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skills: { technical: [], soft: [], tools: [] },
  github: '',
  linkedin: '',
}

function test(name: string, fn: () => void) {
  try {
    fn()
    console.log('✓', name)
  } catch (e) {
    console.error('✗', name, e)
  }
}

// Rule: +10 if name provided
test('name adds 10', () => {
  const withName = { ...empty, personal: { ...empty.personal, name: 'Jane' } }
  if (computeAtsScore(withName) - computeAtsScore(empty) !== 10) throw new Error('expected +10')
})

// Rule: +10 if email provided
test('email adds 10', () => {
  const withEmail = { ...empty, personal: { ...empty.personal, email: 'j@x.com' } }
  if (computeAtsScore(withEmail) - computeAtsScore(empty) !== 10) throw new Error('expected +10')
})

// Rule: +10 if summary > 50 chars
test('summary > 50 chars adds 10', () => {
  const short = { ...empty, summary: 'Short' }
  const long = { ...empty, summary: 'A'.repeat(51) }
  if (computeAtsScore(long) - computeAtsScore(short) !== 10) throw new Error('expected +10')
})

// Rule: +15 if at least 1 experience with bullets
test('experience with bullets adds 15', () => {
  const withExp = { ...empty, experience: [{ id: '1', company: 'X', role: 'Y', dates: '2020', details: 'Did stuff' }] }
  if (computeAtsScore(withExp) - computeAtsScore(empty) !== 15) throw new Error('expected +15')
})

// Rule: +10 if at least 1 education
test('education adds 10', () => {
  const withEdu = { ...empty, education: [{ id: '1', school: 'X', degree: 'Y', dates: '2020', details: '' }] }
  if (computeAtsScore(withEdu) - computeAtsScore(empty) !== 10) throw new Error('expected +10')
})

// Rule: +10 if at least 5 skills
test('5+ skills adds 10', () => {
  const withSkills = { ...empty, skills: { technical: ['a','b','c','d','e'], soft: [], tools: [] } }
  if (computeAtsScore(withSkills) - computeAtsScore(empty) !== 10) throw new Error('expected +10')
})

// Rule: +10 if at least 1 project
test('1 project adds 10', () => {
  const withProj = { ...empty, projects: [{ id: '1', name: 'X', description: '', techStack: [], liveUrl: '', githubUrl: '' }] }
  if (computeAtsScore(withProj) - computeAtsScore(empty) !== 10) throw new Error('expected +10')
})

// Rule: +5 phone, +5 LinkedIn, +5 GitHub
test('phone adds 5', () => {
  const withPhone = { ...empty, personal: { ...empty.personal, phone: '555' } }
  if (computeAtsScore(withPhone) - computeAtsScore(empty) !== 5) throw new Error('expected +5')
})
test('LinkedIn adds 5', () => {
  const withLi = { ...empty, linkedin: 'https://linkedin.com/in/x' }
  if (computeAtsScore(withLi) - computeAtsScore(empty) !== 5) throw new Error('expected +5')
})
test('GitHub adds 5', () => {
  const withGh = { ...empty, github: 'https://github.com/x' }
  if (computeAtsScore(withGh) - computeAtsScore(empty) !== 5) throw new Error('expected +5')
})

// Rule: +10 if summary has action verbs
test('action verbs in summary add 10', () => {
  const noVerb = { ...empty, summary: 'A'.repeat(51) }
  const withVerb = { ...empty, summary: 'A'.repeat(40) + ' built something great' }
  if (computeAtsScore(withVerb) - computeAtsScore(noVerb) !== 10) throw new Error('expected +10')
})

// Labels
test('Labels: 0-40 Needs Work', () => {
  if (getAtsLabel(0) !== 'Needs Work' || getAtsLabel(40) !== 'Needs Work') throw new Error()
})
test('Labels: 41-70 Getting There', () => {
  if (getAtsLabel(41) !== 'Getting There' || getAtsLabel(70) !== 'Getting There') throw new Error()
})
test('Labels: 71-100 Strong Resume', () => {
  if (getAtsLabel(71) !== 'Strong Resume' || getAtsLabel(100) !== 'Strong Resume') throw new Error()
})

// Suggestions include point values
test('Suggestions have point values', () => {
  const sugs = getAtsSuggestions(empty)
  if (sugs.length === 0) throw new Error('expected suggestions for empty resume')
  sugs.forEach((s) => {
    if (typeof s.points !== 'number' || s.points <= 0) throw new Error('expected positive points')
  })
})

console.log('\nATS Score tests complete.')
