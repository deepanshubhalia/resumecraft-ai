import { ResumeData } from '@/types/resume';

export interface ATSResult {
  score: number;
  missingSections: string[];
  suggestions: string[];
  keywordAnalysis: {
    found: string[];
    missing: string[];
    density: number; // percentage
  };
}

const COMMON_ATS_KEYWORDS = [
  'react', 'next.js', 'typescript', 'javascript', 'html', 'css', 'tailwind',
  'node.js', 'express', 'python', 'java', 'sql', 'nosql', 'mongodb', 'postgresql',
  'git', 'github', 'docker', 'kubernetes', 'aws', 'cloud', 'ci/cd', 'agile',
  'scrum', 'testing', 'jest', 'cypress', 'rest api', 'graphql', 'system design',
  'performance', 'optimization', 'accessibility', 'a11y', 'responsive', 'ui/ux',
  'collaboration', 'leadership', 'analytics', 'architecture', 'database', 'frontend',
  'backend', 'fullstack', 'deployment', 'linux'
];

export function analyzeATS(data: ResumeData): ATSResult {
  let score = 0;
  const missingSections: string[] = [];
  const suggestions: string[] = [];
  
  // 1. Email (10 pts)
  if (data.personalInfo.email && data.personalInfo.email.trim() !== '') {
    score += 10;
  } else {
    missingSections.push('Email Address');
    suggestions.push('Add your email address so recruiters can contact you.');
  }

  // 2. Phone (10 pts)
  if (data.personalInfo.phone && data.personalInfo.phone.trim() !== '') {
    score += 10;
  } else {
    missingSections.push('Phone Number');
    suggestions.push('Add a phone number to make it easy for recruiters to reach you.');
  }

  // 3. Location (5 pts)
  if (data.personalInfo.location && data.personalInfo.location.trim() !== '') {
    score += 5;
  } else {
    missingSections.push('Location');
    suggestions.push('Add your location (City, State/Country) to satisfy local hiring requirements.');
  }

  // 4. Summary (10 pts)
  if (data.summary && data.summary.trim() !== '') {
    const len = data.summary.trim().length;
    if (len >= 150) {
      score += 10;
    } else {
      score += 5;
      suggestions.push('Expand your professional summary to at least 150 characters to better describe your background.');
    }
  } else {
    missingSections.push('Professional Summary');
    suggestions.push('Write a compelling professional summary that highlights your key achievements.');
  }

  // 5. Skills (15 pts)
  if (data.skills && data.skills.length > 0) {
    if (data.skills.length >= 8) {
      score += 15;
    } else if (data.skills.length >= 4) {
      score += 10;
      suggestions.push('Consider adding more technical/soft skills (at least 8) to stand out.');
    } else {
      score += 5;
      suggestions.push('Add more key skills (at least 5) to showcase your core competencies.');
    }
  } else {
    missingSections.push('Skills');
    suggestions.push('Add your key skills (such as languages, frameworks, or tools) in the Skills section.');
  }

  // 6. Experience (15 pts)
  if (data.experience && data.experience.length > 0) {
    let totalRespLength = 0;
    data.experience.forEach(exp => {
      totalRespLength += (exp.responsibilities || '').trim().length;
    });

    if (totalRespLength >= 150) {
      score += 15;
    } else {
      score += 8;
      suggestions.push('Describe your responsibilities and achievements in detail for each work experience entry (aim for > 150 characters total).');
    }
  } else {
    missingSections.push('Work Experience');
    suggestions.push('Add at least one professional work experience entry to validate your career history.');
  }

  // 7. Projects (10 pts)
  if (data.projects && data.projects.length > 0) {
    let hasTechStack = true;
    data.projects.forEach(p => {
      if (!p.techStack || p.techStack.trim() === '') hasTechStack = false;
    });

    if (hasTechStack) {
      score += 10;
    } else {
      score += 5;
      suggestions.push('List the technologies and tools used for each of your projects.');
    }
  } else {
    missingSections.push('Projects');
    suggestions.push('Add at least one project to demonstrate your practical application of skills.');
  }

  // 8. Education (10 pts)
  if (data.education && data.education.length > 0) {
    let hasCGPA = false;
    data.education.forEach(edu => {
      if (edu.cgpa && edu.cgpa.trim() !== '') hasCGPA = true;
    });

    if (hasCGPA) {
      score += 10;
    } else {
      score += 7;
      suggestions.push('Add your CGPA or GPA to your education details if it is strong.');
    }
  } else {
    missingSections.push('Education');
    suggestions.push('Add your academic history (degrees, college names, graduation years).');
  }

  // 9. Achievements & Certifications (10 pts)
  let achScore = 0;
  if (data.achievements && data.achievements.length > 0) {
    achScore += 5;
  } else {
    suggestions.push('Add key professional or academic achievements to highlight your success.');
  }
  if (data.certifications && data.certifications.length > 0) {
    achScore += 5;
  } else {
    suggestions.push('Add industry certifications to validate your professional expertise.');
  }
  score += achScore;

  // 10. Keyword Density (10 pts)
  // Gather all text to search keywords in
  const combinedText = [
    data.summary,
    ...data.experience.map(e => `${e.role} ${e.responsibilities}`),
    ...data.projects.map(p => `${p.name} ${p.description} ${p.techStack}`),
    ...data.skills
  ].join(' ').toLowerCase();

  const foundKeywords: string[] = [];
  const missingKeywords: string[] = [];

  COMMON_ATS_KEYWORDS.forEach(kw => {
    // Escape special characters for regex (like next.js, ui/ux, ci/cd)
    const escaped = kw.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'i');
    if (regex.test(combinedText)) {
      foundKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  });

  const densityPercent = Math.round((foundKeywords.length / COMMON_ATS_KEYWORDS.length) * 100);
  
  // Keyword score component (10 pts max)
  let keywordScore = 0;
  if (foundKeywords.length >= 8) {
    keywordScore = 10;
  } else if (foundKeywords.length >= 4) {
    keywordScore = 6;
    suggestions.push('Try incorporating more industry-standard keywords into your summary and experience (e.g., Git, Cloud, CI/CD, Agile).');
  } else {
    keywordScore = 2;
    suggestions.push('Add relevant professional and technical terms to optimize your resume for keyword-based search filters.');
  }
  score += keywordScore;

  // Normalize final score to max 100 (in case there's any overflow, though we designed it to sum to exactly 100 if we didn't include location/etc.)
  // Let's check: 
  // 1. Email (10)
  // 2. Phone (10)
  // 3. Location (5)
  // 4. Summary (10)
  // 5. Skills (15)
  // 6. Experience (15)
  // 7. Projects (10)
  // 8. Education (10)
  // 9. Achievements & Certs (10)
  // 10. Keywords (10)
  // Sum = 105. Let's cap the final score at 100.
  const finalScore = Math.min(score, 100);

  // Return limited missing keywords to avoid overwhelming suggestions
  const displayMissingKeywords = missingKeywords.slice(0, 10);

  return {
    score: finalScore,
    missingSections,
    suggestions: suggestions.slice(0, 5), // return top 5 suggestions
    keywordAnalysis: {
      found: foundKeywords,
      missing: displayMissingKeywords,
      density: densityPercent
    }
  };
}
