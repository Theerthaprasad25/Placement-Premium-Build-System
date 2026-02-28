export interface PersonalInfo {
  name: string
  email: string
  phone: string
  location: string
}

export interface EducationEntry {
  id: string
  school: string
  degree: string
  dates: string
  details: string
}

export interface ExperienceEntry {
  id: string
  company: string
  role: string
  dates: string
  details: string
}

export interface ProjectEntry {
  id: string
  name: string
  description: string
  techStack: string[]
  liveUrl: string
  githubUrl: string
}

export interface SkillsData {
  technical: string[]
  soft: string[]
  tools: string[]
}

export interface ResumeData {
  personal: PersonalInfo
  summary: string
  education: EducationEntry[]
  experience: ExperienceEntry[]
  projects: ProjectEntry[]
  skills: SkillsData
  github: string
  linkedin: string
}
