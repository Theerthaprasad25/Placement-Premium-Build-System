import type { ResumeData } from '@/types/resume'

export const SAMPLE_DATA: ResumeData = {
  personal: {
    name: 'Jane Doe',
    email: 'jane.doe@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
  },
  summary:
    'Full-stack developer with 5+ years of experience building scalable web applications. Passionate about clean code and user-centered design.',
  education: [
    {
      id: 'edu-1',
      school: 'Stanford University',
      degree: 'B.S. Computer Science',
      dates: '2015 – 2019',
      details: 'GPA 3.8, Dean\'s List',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Tech Corp',
      role: 'Senior Software Engineer',
      dates: '2021 – Present',
      details: 'Led migration to microservices. Improved API latency by 40%. Mentored 3 junior developers.',
    },
    {
      id: 'exp-2',
      company: 'Startup Inc',
      role: 'Software Engineer',
      dates: '2019 – 2021',
      details: 'Built core product features. Collaborated with design and product teams.',
    },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'Open Source CLI Tool',
      description: 'Developer tool with 10k+ weekly downloads. Built with TypeScript and Node.js.',
      techStack: ['TypeScript', 'Node.js', 'CLI'],
      liveUrl: '',
      githubUrl: 'https://github.com/janedoe/cli-tool',
    },
  ],
  skills: {
    technical: ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL'],
    soft: ['Team Leadership', 'Problem Solving'],
    tools: ['Git', 'Docker', 'AWS'],
  },
  github: 'https://github.com/janedoe',
  linkedin: 'https://linkedin.com/in/janedoe',
}
