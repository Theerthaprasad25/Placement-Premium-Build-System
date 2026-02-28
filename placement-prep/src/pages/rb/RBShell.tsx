import { useLocation } from 'react-router-dom'
import RBLayout from '@/layouts/RBLayout'

const STEP_CONFIG: Record<string, { stepNum: number; title: string; subtext: string; promptPlaceholder?: string }> = {
  '01-problem': {
    stepNum: 1,
    title: 'Problem',
    subtext: 'Define the problem your AI Resume Builder will solve.',
    promptPlaceholder: 'Paste or type the prompt to copy into Lovable...',
  },
  '02-market': {
    stepNum: 2,
    title: 'Market',
    subtext: 'Research the market and target users.',
    promptPlaceholder: 'Paste or type the prompt to copy into Lovable...',
  },
  '03-architecture': {
    stepNum: 3,
    title: 'Architecture',
    subtext: 'Define the high-level architecture.',
    promptPlaceholder: 'Paste or type the prompt to copy into Lovable...',
  },
  '04-hld': {
    stepNum: 4,
    title: 'HLD',
    subtext: 'Create the High-Level Design.',
    promptPlaceholder: 'Paste or type the prompt to copy into Lovable...',
  },
  '05-lld': {
    stepNum: 5,
    title: 'LLD',
    subtext: 'Create the Low-Level Design.',
    promptPlaceholder: 'Paste or type the prompt to copy into Lovable...',
  },
  '06-build': {
    stepNum: 6,
    title: 'Build',
    subtext: 'Build the AI Resume Builder in Lovable.',
    promptPlaceholder: 'Paste or type the prompt to copy into Lovable...',
  },
  '07-test': {
    stepNum: 7,
    title: 'Test',
    subtext: 'Test the application.',
    promptPlaceholder: 'Paste or type the prompt to copy into Lovable...',
  },
  '08-ship': {
    stepNum: 8,
    title: 'Ship',
    subtext: 'Deploy and ship the application.',
    promptPlaceholder: 'Paste or type the prompt to copy into Lovable...',
  },
  proof: {
    stepNum: 0,
    title: 'Proof',
    subtext: 'Submit your links and copy the final submission.',
    promptPlaceholder: '',
  },
}

export default function RBShell() {
  const { pathname } = useLocation()
  const segment = pathname.replace(/^\/rb\/?/, '').split('/')[0] || '01-problem'
  const config = STEP_CONFIG[segment] ?? STEP_CONFIG['01-problem']

  return (
    <RBLayout
      stepNum={config.stepNum}
      title={config.title}
      subtext={config.subtext}
      promptPlaceholder={config.promptPlaceholder}
      showBuildPanel={segment !== 'proof'}
    />
  )
}
