import { useResume, useLoadSample, useReset } from '@/context/ResumeContext'
import BuilderForm from '@/components/resume/BuilderForm'
import LivePreview from '@/components/resume/LivePreview'
import AtsScore from '@/components/resume/AtsScore'
import TemplatePicker from '@/components/resume/TemplatePicker'
import ColorThemePicker from '@/components/resume/ColorThemePicker'

export default function ResumeBuilder() {
  const { data } = useResume()
  const loadSample = useLoadSample()
  const reset = useReset()

  return (
    <section className="kodnest-context-header" style={{ borderBottom: 'none', paddingBottom: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-2)', gap: 'var(--space-2)' }}>
        <div>
          <h1 className="kodnest-context-header__title">Builder</h1>
          <p className="kodnest-context-header__subtext">
            Fill in your details. Preview updates live.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
          <button type="button" className="kodnest-btn kodnest-btn--secondary" onClick={loadSample}>
            Load Sample Data
          </button>
          <button type="button" className="kodnest-btn kodnest-btn--secondary" onClick={reset}>
            Reset
          </button>
        </div>
      </div>

      <div className="kodnest-main" style={{ marginTop: 'var(--space-3)' }}>
        <div className="kodnest-workspace" style={{ overflowY: 'auto' }}>
          <BuilderForm />
        </div>
        <aside className="kodnest-panel" style={{ overflowY: 'auto' }}>
          <TemplatePicker />
          <ColorThemePicker />
          <LivePreview data={data} />
          <AtsScore data={data} />
        </aside>
      </div>
    </section>
  )
}
