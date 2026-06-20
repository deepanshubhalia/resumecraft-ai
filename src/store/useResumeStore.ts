import { create } from 'zustand';
import { ResumeData, ResumeTemplateType } from '@/types/resume';

interface ResumeState {
  resumeData: ResumeData;
  selectedTemplate: ResumeTemplateType;
  isDarkMode: boolean;
  isInitialized: boolean;
  
  // Initialization
  initializeStore: () => void;

  // Actions
  updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) => void;
  updateSummary: (summary: string) => void;
  
  // Education
  addEducation: () => void;
  removeEducation: (id: string) => void;
  updateEducation: (id: string, edu: Partial<ResumeData['education'][number]>) => void;
  
  // Skills
  addSkill: (skill: string) => void;
  removeSkill: (skill: string) => void;
  setSkills: (skills: string[]) => void;
  
  // Projects
  addProject: () => void;
  removeProject: (id: string) => void;
  updateProject: (id: string, proj: Partial<ResumeData['projects'][number]>) => void;
  
  // Experience
  addExperience: () => void;
  removeExperience: (id: string) => void;
  updateExperience: (id: string, exp: Partial<ResumeData['experience'][number]>) => void;
  
  // Achievements
  addAchievement: (text: string) => void;
  removeAchievement: (index: number) => void;
  updateAchievement: (index: number, text: string) => void;
  
  // Certifications
  addCertification: (text: string) => void;
  removeCertification: (index: number) => void;
  updateCertification: (index: number, text: string) => void;

  // Global Actions
  loadSampleData: () => void;
  resetResumeData: () => void;
  setSelectedTemplate: (template: ResumeTemplateType) => void;
  toggleDarkMode: () => void;
}

const initialResumeData: ResumeData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    linkedinUrl: '',
    githubUrl: '',
    portfolioUrl: '',
    location: '',
  },
  summary: '',
  education: [],
  skills: [],
  projects: [],
  experience: [],
  achievements: [],
  certifications: [],
};

const sampleResumeData: ResumeData = {
  personalInfo: {
    fullName: 'Deepanshu Bhalia',
    email: 'deepanshubhalia1234@gmail.com',
    phone: '+1 (555) 019-2834',
    linkedinUrl: 'https://linkedin.com/in/deepanshubhalia',
    githubUrl: 'https://github.com/deepanshubhalia',
    portfolioUrl: 'https://deepanshubhalia.dev',
    location: 'San Francisco, CA',
  },
  summary: 'Innovative Senior Software Engineer with 5+ years of experience designing, building, and deploying scalable web applications. Expert in React, Next.js, TypeScript, and Node.js. Proven track record of optimizing page speed and application performance, leading cross-functional teams, and implementing responsive, accessible user interfaces.',
  education: [
    {
      id: 'edu-1',
      degree: 'B.S. in Computer Science & Engineering',
      college: 'Stanford University',
      cgpa: '3.9 / 4.0',
      startYear: '2018',
      endYear: '2022',
    }
  ],
  skills: [
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Tailwind CSS',
    'Node.js',
    'Zustand',
    'GraphQL',
    'REST APIs',
    'Git',
    'Docker',
    'CI/CD',
    'AWS',
    'System Design',
    'Unit Testing'
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'ResumeCraft AI',
      description: 'Built a professional ATS-optimized resume builder that allows users to create, preview, customize, and download high-quality resumes. Implemented live preview rendering, multiple designs, and real-time ATS scoring calculations.',
      techStack: 'Next.js, TypeScript, Tailwind CSS, Zustand, Framer Motion',
      githubLink: 'https://github.com/deepanshubhalia/resume-craft-ai',
      liveLink: 'https://resumecraft-ai.vercel.app',
    },
    {
      id: 'proj-2',
      name: 'E-Commerce Platform',
      description: 'Designed and developed a highly-responsive online marketplace with dynamic routing, serverless API endpoints, and Stripe payment integration. Achieved 40% page speed increase and 98% Lighthouse performance score.',
      techStack: 'Next.js, Tailwind CSS, Stripe, PostgreSQL, Prisma',
      githubLink: 'https://github.com/deepanshubhalia/e-commerce',
      liveLink: 'https://shop-next-demo.vercel.app',
    }
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Digital Heroes Co.',
      role: 'Lead Developer',
      duration: 'June 2024 - Present',
      responsibilities: 'Lead frontend development for high-impact web applications using Next.js and TypeScript. Establish styling systems and design tokens to speed up delivery. Optimize Core Web Vitals resulting in a 30% reduction in Largest Contentful Paint (LCP) and Interactive Next Paint (INP). Mentor junior developers and lead code reviews.',
    },
    {
      id: 'exp-2',
      company: 'Tech Innovations Inc.',
      role: 'Software Engineer',
      duration: 'August 2022 - June 2024',
      responsibilities: 'Developed responsive dashboard interfaces and data visualizations. Implemented strict form validation using React Hook Form and Zod. Wrote extensive unit and integration tests, elevating codebase test coverage from 60% to 85%. Collaborated in an Agile team of 8.',
    }
  ],
  achievements: [
    'Won 1st place at the Digital Heroes Hackathon out of 150+ teams.',
    'Reduced main JS bundle sizes by 45% using code splitting and lazy loading.'
  ],
  certifications: [
    'AWS Certified Solutions Architect - Associate',
    'Certified ScrumMaster (CSM) - Scrum Alliance'
  ]
};

// Helper to save to localStorage safely
const saveToLocalStorage = (data: ResumeData, template: ResumeTemplateType, darkMode: boolean) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('resumecraft_data', JSON.stringify(data));
    localStorage.setItem('resumecraft_template', template);
    localStorage.setItem('resumecraft_darkmode', String(darkMode));
  }
};

export const useResumeStore = create<ResumeState>((set, get) => ({
  resumeData: initialResumeData,
  selectedTemplate: 'modern',
  isDarkMode: false,
  isInitialized: false,

  initializeStore: () => {
    if (typeof window === 'undefined' || get().isInitialized) return;
    
    try {
      const dataStr = localStorage.getItem('resumecraft_data');
      const templateStr = localStorage.getItem('resumecraft_template');
      const darkModeStr = localStorage.getItem('resumecraft_darkmode');
      
      const loadedData = dataStr ? JSON.parse(dataStr) : initialResumeData;
      const loadedTemplate = (templateStr as ResumeTemplateType) || 'modern';
      const loadedDarkMode = darkModeStr === 'true';

      // Apply initial theme class
      if (loadedDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }

      set({
        resumeData: loadedData,
        selectedTemplate: loadedTemplate,
        isDarkMode: loadedDarkMode,
        isInitialized: true,
      });
    } catch (e) {
      console.error('Failed to load local storage state:', e);
      set({ isInitialized: true });
    }
  },

  updatePersonalInfo: (info) => {
    set((state) => {
      const updated = {
        ...state.resumeData,
        personalInfo: { ...state.resumeData.personalInfo, ...info },
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  updateSummary: (summary) => {
    set((state) => {
      const updated = { ...state.resumeData, summary };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  addEducation: () => {
    set((state) => {
      const newEdu = {
        id: `edu-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        degree: '',
        college: '',
        cgpa: '',
        startYear: '',
        endYear: '',
      };
      const updated = {
        ...state.resumeData,
        education: [...state.resumeData.education, newEdu],
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  removeEducation: (id) => {
    set((state) => {
      const updated = {
        ...state.resumeData,
        education: state.resumeData.education.filter((edu) => edu.id !== id),
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  updateEducation: (id, edu) => {
    set((state) => {
      const updated = {
        ...state.resumeData,
        education: state.resumeData.education.map((item) =>
          item.id === id ? { ...item, ...edu } : item
        ),
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  addSkill: (skill) => {
    set((state) => {
      const trimmed = skill.trim();
      if (!trimmed || state.resumeData.skills.includes(trimmed)) return {};
      const updated = {
        ...state.resumeData,
        skills: [...state.resumeData.skills, trimmed],
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  removeSkill: (skill) => {
    set((state) => {
      const updated = {
        ...state.resumeData,
        skills: state.resumeData.skills.filter((s) => s !== skill),
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  setSkills: (skills) => {
    set((state) => {
      const updated = { ...state.resumeData, skills };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  addProject: () => {
    set((state) => {
      const newProj = {
        id: `proj-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: '',
        description: '',
        techStack: '',
        githubLink: '',
        liveLink: '',
      };
      const updated = {
        ...state.resumeData,
        projects: [...state.resumeData.projects, newProj],
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  removeProject: (id) => {
    set((state) => {
      const updated = {
        ...state.resumeData,
        projects: state.resumeData.projects.filter((proj) => proj.id !== id),
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  updateProject: (id, proj) => {
    set((state) => {
      const updated = {
        ...state.resumeData,
        projects: state.resumeData.projects.map((item) =>
          item.id === id ? { ...item, ...proj } : item
        ),
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  addExperience: () => {
    set((state) => {
      const newExp = {
        id: `exp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        company: '',
        role: '',
        duration: '',
        responsibilities: '',
      };
      const updated = {
        ...state.resumeData,
        experience: [...state.resumeData.experience, newExp],
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  removeExperience: (id) => {
    set((state) => {
      const updated = {
        ...state.resumeData,
        experience: state.resumeData.experience.filter((exp) => exp.id !== id),
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  updateExperience: (id, exp) => {
    set((state) => {
      const updated = {
        ...state.resumeData,
        experience: state.resumeData.experience.map((item) =>
          item.id === id ? { ...item, ...exp } : item
        ),
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  addAchievement: (text) => {
    set((state) => {
      const trimmed = text.trim();
      if (!trimmed) return {};
      const updated = {
        ...state.resumeData,
        achievements: [...state.resumeData.achievements, trimmed],
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  removeAchievement: (index) => {
    set((state) => {
      const updated = {
        ...state.resumeData,
        achievements: state.resumeData.achievements.filter((_, idx) => idx !== index),
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  updateAchievement: (index, text) => {
    set((state) => {
      const updated = {
        ...state.resumeData,
        achievements: state.resumeData.achievements.map((item, idx) =>
          idx === index ? text : item
        ),
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  addCertification: (text) => {
    set((state) => {
      const trimmed = text.trim();
      if (!trimmed) return {};
      const updated = {
        ...state.resumeData,
        certifications: [...state.resumeData.certifications, trimmed],
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  removeCertification: (index) => {
    set((state) => {
      const updated = {
        ...state.resumeData,
        certifications: state.resumeData.certifications.filter((_, idx) => idx !== index),
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  updateCertification: (index, text) => {
    set((state) => {
      const updated = {
        ...state.resumeData,
        certifications: state.resumeData.certifications.map((item, idx) =>
          idx === index ? text : item
        ),
      };
      saveToLocalStorage(updated, state.selectedTemplate, state.isDarkMode);
      return { resumeData: updated };
    });
  },

  loadSampleData: () => {
    const template = get().selectedTemplate;
    const darkMode = get().isDarkMode;
    set({ resumeData: sampleResumeData });
    saveToLocalStorage(sampleResumeData, template, darkMode);
  },

  resetResumeData: () => {
    const template = get().selectedTemplate;
    const darkMode = get().isDarkMode;
    set({ resumeData: initialResumeData });
    saveToLocalStorage(initialResumeData, template, darkMode);
  },

  setSelectedTemplate: (template) => {
    set({ selectedTemplate: template });
    saveToLocalStorage(get().resumeData, template, get().isDarkMode);
  },

  toggleDarkMode: () => {
    set((state) => {
      const newMode = !state.isDarkMode;
      if (newMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      saveToLocalStorage(state.resumeData, state.selectedTemplate, newMode);
      return { isDarkMode: newMode };
    });
  },
}));
