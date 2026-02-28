import { useLocation, useNavigate } from 'react-router-dom'
import { hasArtifact } from '@/lib/rbStorage'
import { RB_STEPS } from '@/lib/rbStorage'

export default function RBStep() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const segment = pathname.replace(/^\/rb\/?/, '').split('/')[0] || '01-problem'

  const step = RB_STEPS.find((s) => s.path === segment) ?? RB_STEPS[0]
  const stepNum = step.stepNum
  const prevStep = RB_STEPS.find((s) => s.stepNum === stepNum - 1)
  const nextStep = RB_STEPS.find((s) => s.stepNum === stepNum + 1)
  const canGoNext = hasArtifact(stepNum)
  const isLastStep = stepNum === 8

  const handlePrev = () => {
    if (prevStep) navigate(`/rb/${prevStep.path}`)
  }

  const handleNext = () => {
    if (isLastStep) navigate('/rb/proof')
    else if (nextStep && canGoNext) navigate(`/rb/${nextStep.path}`)
  }

  return (
    <div className="rb-card" style={{ marginBottom: 24 }}>
      <p style={{ color: 'var(--rb-muted)', marginBottom: 16 }}>
        Step {stepNum} content will go here. Upload an artifact via the build panel to enable Next.
      </p>

      <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
        <button
          type="button"
          className="rb-btn-secondary"
          onClick={handlePrev}
          disabled={!prevStep}
        >
          Previous
        </button>
        <button
          type="button"
          className="rb-btn-primary"
          onClick={handleNext}
          disabled={!canGoNext}
        >
          {isLastStep ? 'Go to Proof' : 'Next'}
        </button>
      </div>
    </div>
  )
}
