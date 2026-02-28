import { useResume, useLoadSample } from '@/context/ResumeContext'
import BuilderForm from '@/components/builder/BuilderForm'
import LivePreview from '@/components/builder/LivePreview'
import AtsScore from '@/components/builder/AtsScore'
import TemplatePicker from '@/components/builder/TemplatePicker'
import ColorThemePicker from '@/components/builder/ColorThemePicker'

export default function Builder() {
  const { data } = useResume()
  const loadSample = useLoadSample()

  return (
    <section className="kodnest-context-header" style={{ borderBottom: 'none', paddingBottom: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
        <div>
          <h1 className="kodnest-context-header__title">Builder</h1>
          <p className="kodnest-context-header__subtext">
            Fill in your details. Preview updates live.
          </p>
        </div>
        <button type="button" className="kodnest-btn kodnest-btn--secondary" onClick={loadSample}>
          Load Sample Data
        </button>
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
