export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
  portfolioUrl: string;
  location: string;
}

export interface Education {
  id: string;
  degree: string;
  college: string;
  cgpa: string;
  startYear: string;
  endYear: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string; // Comma separated or string
  githubLink?: string;
  liveLink?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string; // e.g., "Jan 2024 - Present" or separate start/end
  responsibilities: string; // text or array of strings, let's support rich text/bullet points or simple textarea
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  education: Education[];
  skills: string[];
  projects: Project[];
  experience: Experience[];
  achievements: string[];
  certifications: string[];
}

export type ResumeTemplateType = 'modern' | 'minimal' | 'corporate' | 'creative';
