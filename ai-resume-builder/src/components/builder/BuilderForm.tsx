import { useResume } from '@/context/ResumeContext'
import type { EducationEntry, ExperienceEntry, ProjectEntry } from '@/types/resume'
import BulletGuidance from './BulletGuidance'
import ProjectsSection from './ProjectsSection'
import SkillsSection from './SkillsSection'

function genId() {
  return Math.random().toString(36).slice(2, 11)
}

export default function BuilderForm() {
  const { data, setData } = useResume()

  const setPersonal = (k: keyof typeof data.personal, v: string) =>
    setData((d) => ({ ...d, personal: { ...d.personal, [k]: v } }))

  const addEducation = () =>
    setData((d) => ({
      ...d,
      education: [...d.education, { id: genId(), school: '', degree: '', dates: '', details: '' }],
    }))
  const updateEducation = (id: string, f: (e: EducationEntry) => EducationEntry) =>
    setData((d) => ({ ...d, education: d.education.map((e) => (e.id === id ? f(e) : e)) }))
  const removeEducation = (id: string) =>
    setData((d) => ({ ...d, education: d.education.filter((e) => e.id !== id) }))

  const addExperience = () =>
    setData((d) => ({
      ...d,
      experience: [...d.experience, { id: genId(), company: '', role: '', dates: '', details: '' }],
    }))
  const updateExperience = (id: string, f: (e: ExperienceEntry) => ExperienceEntry) =>
    setData((d) => ({ ...d, experience: d.experience.map((e) => (e.id === id ? f(e) : e)) }))
  const removeExperience = (id: string) =>
    setData((d) => ({ ...d, experience: d.experience.filter((e) => e.id !== id) }))

  const addProject = () =>
    setData((d) => ({
      ...d,
      projects: [...d.projects, { id: genId(), name: '', description: '', techStack: [], liveUrl: '', githubUrl: '' }],
    }))
  const updateProject = (id: string, f: (p: ProjectEntry) => ProjectEntry) =>
    setData((d) => ({ ...d, projects: d.projects.map((p) => (p.id === id ? f(p) : p)) }))
  const removeProject = (id: string) =>
    setData((d) => ({ ...d, projects: d.projects.filter((p) => p.id !== id) }))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <div className="kodnest-card">
        <h3 style={{ margin: '0 0 var(--space-2)', fontFamily: 'var(--font-heading)' }}>Personal Info</h3>
        <div style={{ display: 'grid', gap: 'var(--space-2)' }}>
          <input className="kodnest-input" placeholder="Name" value={data.personal.name} onChange={(e) => setPersonal('name', e.target.value)} />
          <input className="kodnest-input" type="email" placeholder="Email" value={data.personal.email} onChange={(e) => setPersonal('email', e.target.value)} />
          <input className="kodnest-input" placeholder="Phone" value={data.personal.phone} onChange={(e) => setPersonal('phone', e.target.value)} />
          <input className="kodnest-input" placeholder="Location" value={data.personal.location} onChange={(e) => setPersonal('location', e.target.value)} />
        </div>
      </div>

      <div className="kodnest-card">
        <h3 style={{ margin: '0 0 var(--space-2)', fontFamily: 'var(--font-heading)' }}>Summary</h3>
        <textarea className="kodnest-input kodnest-textarea" placeholder="Professional summary..." value={data.summary} onChange={(e) => setData((d) => ({ ...d, summary: e.target.value }))} />
      </div>

      <div className="kodnest-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)' }}>Education</h3>
          <button type="button" className="kodnest-btn kodnest-btn--secondary kodnest-status-btn" onClick={addEducation}>Add</button>
        </div>
        {data.education.map((e) => (
          <div key={e.id} style={{ marginBottom: 'var(--space-2)', paddingBottom: 'var(--space-2)', borderBottom: '1px solid var(--color-border)' }}>
            <input className="kodnest-input" placeholder="School" value={e.school} onChange={(ev) => updateEducation(e.id, (x) => ({ ...x, school: ev.target.value }))} style={{ marginBottom: 'var(--space-1)' }} />
            <input className="kodnest-input" placeholder="Degree" value={e.degree} onChange={(ev) => updateEducation(e.id, (x) => ({ ...x, degree: ev.target.value }))} style={{ marginBottom: 'var(--space-1)' }} />
            <input className="kodnest-input" placeholder="Dates" value={e.dates} onChange={(ev) => updateEducation(e.id, (x) => ({ ...x, dates: ev.target.value }))} style={{ marginBottom: 'var(--space-1)' }} />
            <textarea className="kodnest-input kodnest-textarea" placeholder="Details" value={e.details} onChange={(ev) => updateEducation(e.id, (x) => ({ ...x, details: ev.target.value }))} rows={2} style={{ marginBottom: 'var(--space-1)' }} />
            <button type="button" className="kodnest-btn kodnest-btn--secondary kodnest-status-btn" onClick={() => removeEducation(e.id)}>Remove</button>
          </div>
        ))}
      </div>

      <div className="kodnest-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)' }}>Experience</h3>
          <button type="button" className="kodnest-btn kodnest-btn--secondary kodnest-status-btn" onClick={addExperience}>Add</button>
        </div>
        {data.experience.map((e) => (
          <div key={e.id} style={{ marginBottom: 'var(--space-2)', paddingBottom: 'var(--space-2)', borderBottom: '1px solid var(--color-border)' }}>
            <input className="kodnest-input" placeholder="Company" value={e.company} onChange={(ev) => updateExperience(e.id, (x) => ({ ...x, company: ev.target.value }))} style={{ marginBottom: 'var(--space-1)' }} />
            <input className="kodnest-input" placeholder="Role" value={e.role} onChange={(ev) => updateExperience(e.id, (x) => ({ ...x, role: ev.target.value }))} style={{ marginBottom: 'var(--space-1)' }} />
            <input className="kodnest-input" placeholder="Dates" value={e.dates} onChange={(ev) => updateExperience(e.id, (x) => ({ ...x, dates: ev.target.value }))} style={{ marginBottom: 'var(--space-1)' }} />
            <textarea className="kodnest-input kodnest-textarea" placeholder="Details (one bullet per line)" value={e.details} onChange={(ev) => updateExperience(e.id, (x) => ({ ...x, details: ev.target.value }))} rows={2} style={{ marginBottom: 'var(--space-1)' }} />
            <BulletGuidance text={e.details} />
            <button type="button" className="kodnest-btn kodnest-btn--secondary kodnest-status-btn" onClick={() => removeExperience(e.id)} style={{ marginTop: 'var(--space-1)' }}>Remove</button>
          </div>
        ))}
      </div>

      <ProjectsSection
        projects={data.projects}
        onAdd={addProject}
        onUpdate={updateProject}
        onRemove={removeProject}
      />

      <SkillsSection skills={data.skills} onChange={(s) => setData((d) => ({ ...d, skills: s }))} />

      <div className="kodnest-card">
        <h3 style={{ margin: '0 0 var(--space-2)', fontFamily: 'var(--font-heading)' }}>Links</h3>
        <input className="kodnest-input" placeholder="GitHub URL" value={data.github} onChange={(e) => setData((d) => ({ ...d, github: e.target.value }))} style={{ marginBottom: 'var(--space-1)' }} />
        <input className="kodnest-input" placeholder="LinkedIn URL" value={data.linkedin} onChange={(e) => setData((d) => ({ ...d, linkedin: e.target.value }))} />
      </div>
    </div>
  )
}
