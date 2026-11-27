export interface Skill {
  name: string
  icon: string
  category: 'tools' | 'expertise' | 'research' | 'craft'
}

export interface Experience {
  title: string
  company: string
  period: string
  description: string[]
  type: 'fulltime' | 'internship'
}

export interface Project {
  title: string
  company: string
  period: string
  description: string[]
  liveUrl?: string
  technologies: string[]
}

export interface Education {
  degree: string
  institution: string
  year: string
  location: string
}

export interface PersonalInfo {
  name: string
  title: string
  location: string
  email: string
  phone: string
  behance: string
  linkedin: string
  github: string
  summary: string
}
