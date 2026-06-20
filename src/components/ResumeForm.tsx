'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { 
  User, Mail, Phone, MapPin, Linkedin, Github, Globe, 
  FileText, Briefcase, GraduationCap, Code2, Award, 
  ShieldCheck, Plus, Trash2, Sparkles, RefreshCw, X,
  ChevronDown, ChevronUp
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';

export default function ResumeForm() {
  const {
    resumeData,
    updatePersonalInfo,
    updateSummary,
    addEducation,
    removeEducation,
    updateEducation,
    addSkill,
    removeSkill,
    addProject,
    removeProject,
    updateProject,
    addExperience,
    removeExperience,
    updateExperience,
    addAchievement,
    removeAchievement,
    updateAchievement,
    addCertification,
    removeCertification,
    updateCertification,
    loadSampleData,
    resetResumeData,
  } = useResumeStore();

  const [openSection, setOpenSection] = useState<string | null>('personal-info');
  const [skillInput, setSkillInput] = useState('');
  const [newAchievement, setNewAchievement] = useState('');
  const [newCertification, setNewCertification] = useState('');

  const { personalInfo, summary, education, skills, projects, experience, achievements, certifications } = resumeData;

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (skillInput.trim()) {
      addSkill(skillInput.trim());
      setSkillInput('');
    }
  };

  const handleSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (skillInput.trim()) {
        addSkill(skillInput.trim());
        setSkillInput('');
      }
    }
  };

  const handleAddAchievement = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAchievement.trim()) {
      addAchievement(newAchievement.trim());
      setNewAchievement('');
    }
  };

  const handleAddCertification = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCertification.trim()) {
      addCertification(newCertification.trim());
      setNewCertification('');
    }
  };

  // Accordion Item Wrapper
  const AccordionItem = ({ 
    id, 
    title, 
    subtitle, 
    icon: Icon, 
    children 
  }: { 
    id: string; 
    title: string; 
    subtitle: string; 
    icon: any; 
    children: React.ReactNode 
  }) => {
    const isOpen = openSection === id;
    return (
      <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl overflow-hidden bg-white/50 dark:bg-slate-900/50 backdrop-blur-md transition-all">
        <button
          type="button"
          onClick={() => toggleSection(id)}
          className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-slate-50/40 dark:hover:bg-slate-900/40 transition-colors focus:outline-none"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">{title}</h3>
              <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
            </div>
          </div>
          <div className="text-slate-400 dark:text-slate-500">
            {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </button>
        
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-slate-200/60 dark:border-slate-800/60 bg-white/10 dark:bg-slate-950/10"
            >
              <div className="px-6 py-5 space-y-4">
                {children}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Quick Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/50 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-500" />
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200">Quick Actions</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={loadSampleData}
            className="flex items-center gap-1.5 border-indigo-200 dark:border-indigo-900 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 font-semibold"
          >
            <Sparkles className="w-4 h-4" />
            Import Sample Data
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={resetResumeData}
            className="flex items-center gap-1.5 border-rose-200 dark:border-rose-950 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-semibold"
          >
            <RefreshCw className="w-4 h-4" />
            Reset Form
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {/* PERSONAL INFORMATION */}
        <AccordionItem 
          id="personal-info" 
          title="Personal Information" 
          subtitle="Your contact and social profile links" 
          icon={User}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Full Name *</label>
              <Input
                value={personalInfo.fullName}
                onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
                placeholder="John Doe"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Email Address *</label>
              <Input
                type="email"
                value={personalInfo.email}
                onChange={(e) => updatePersonalInfo({ email: e.target.value })}
                placeholder="johndoe@example.com"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Phone Number *</label>
              <Input
                type="tel"
                value={personalInfo.phone}
                onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Location *</label>
              <Input
                value={personalInfo.location}
                onChange={(e) => updatePersonalInfo({ location: e.target.value })}
                placeholder="City, State"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-355 flex items-center gap-1">
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn URL
              </label>
              <Input
                type="url"
                value={personalInfo.linkedinUrl}
                onChange={(e) => updatePersonalInfo({ linkedinUrl: e.target.value })}
                placeholder="https://linkedin.com/in/username"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-355 flex items-center gap-1">
                <Github className="w-3.5 h-3.5" /> GitHub URL
              </label>
              <Input
                type="url"
                value={personalInfo.githubUrl}
                onChange={(e) => updatePersonalInfo({ githubUrl: e.target.value })}
                placeholder="https://github.com/username"
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-355 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5" /> Portfolio URL
              </label>
              <Input
                type="url"
                value={personalInfo.portfolioUrl}
                onChange={(e) => updatePersonalInfo({ portfolioUrl: e.target.value })}
                placeholder="https://yourwebsite.com"
              />
            </div>
          </div>
        </AccordionItem>

        {/* PROFESSIONAL SUMMARY */}
        <AccordionItem 
          id="summary" 
          title="Professional Summary" 
          subtitle="A brief outline of your professional career" 
          icon={FileText}
        >
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Summary Text</label>
              <span className="text-[10px] font-bold text-slate-500">
                {summary.length} characters
              </span>
            </div>
            <Textarea
              value={summary}
              onChange={(e) => updateSummary(e.target.value)}
              placeholder="Detail your experience, key skills, and what you bring to the table..."
              className="min-h-32 resize-y"
              maxLength={800}
            />
            <p className="text-[10px] text-slate-400">
              Aim for 150 to 500 characters for optimal ATS performance.
            </p>
          </div>
        </AccordionItem>

        {/* WORK EXPERIENCE */}
        <AccordionItem 
          id="experience" 
          title="Work Experience" 
          subtitle="Your professional work history" 
          icon={Briefcase}
        >
          {experience.map((exp, index) => (
            <div key={exp.id} className="p-4 rounded-xl border border-slate-200/70 dark:border-slate-800/70 bg-white/40 dark:bg-slate-900/40 space-y-4 relative">
              <button
                type="button"
                onClick={() => removeExperience(exp.id)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                aria-label="Remove experience"
              >
                <Trash2 className="w-4.5 h-4.5" />
              </button>
              <span className="text-xs font-black text-slate-400">ENTRY #{index + 1}</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Company Name</label>
                  <Input
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                    placeholder="e.g. Google"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Role</label>
                  <Input
                    value={exp.role}
                    onChange={(e) => updateExperience(exp.id, { role: e.target.value })}
                    placeholder="e.g. Senior Software Engineer"
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Duration</label>
                  <Input
                    value={exp.duration}
                    onChange={(e) => updateExperience(exp.id, { duration: e.target.value })}
                    placeholder="e.g. Jan 2022 - Present or 2 Years"
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Responsibilities & Accomplishments</label>
                    <span className="text-[10px] font-bold text-slate-500">
                      {(exp.responsibilities || '').length} characters
                    </span>
                  </div>
                  <Textarea
                    value={exp.responsibilities}
                    onChange={(e) => updateExperience(exp.id, { responsibilities: e.target.value })}
                    placeholder="Mention key tasks, accomplishments using bullet points. E.g.:&#10;- Led design of UI system saving 20% dev time.&#10;- Optimized queries improving LCP by 40%."
                    className="min-h-24 resize-y"
                  />
                </div>
              </div>
            </div>
          ))}
          
          <Button
            type="button"
            onClick={addExperience}
            variant="outline"
            className="w-full flex items-center justify-center gap-1.5 py-5 border-dashed border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-900"
          >
            <Plus className="w-4 h-4" />
            Add Experience Entry
          </Button>
        </AccordionItem>

        {/* EDUCATION */}
        <AccordionItem 
          id="education" 
          title="Education" 
          subtitle="Your academic qualifications" 
          icon={GraduationCap}
        >
          {education.map((edu, index) => (
            <div key={edu.id} className="p-4 rounded-xl border border-slate-200/70 dark:border-slate-800/70 bg-white/40 dark:bg-slate-900/40 space-y-4 relative">
              <button
                type="button"
                onClick={() => removeEducation(edu.id)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                aria-label="Remove education"
              >
                <Trash2 className="w-4.5 h-4.5" />
              </button>
              <span className="text-xs font-black text-slate-400">ENTRY #{index + 1}</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Degree / Program</label>
                  <Input
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                    placeholder="e.g. BS in Computer Science"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-355">College / University</label>
                  <Input
                    value={edu.college}
                    onChange={(e) => updateEducation(edu.id, { college: e.target.value })}
                    placeholder="e.g. Stanford University"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-355">CGPA / GPA</label>
                  <Input
                    value={edu.cgpa}
                    onChange={(e) => updateEducation(edu.id, { cgpa: e.target.value })}
                    placeholder="e.g. 3.9 / 4.0"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Start Year</label>
                    <Input
                      value={edu.startYear}
                      onChange={(e) => updateEducation(edu.id, { startYear: e.target.value })}
                      placeholder="e.g. 2018"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-355">End Year</label>
                    <Input
                      value={edu.endYear}
                      onChange={(e) => updateEducation(edu.id, { endYear: e.target.value })}
                      placeholder="e.g. 2022"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}

          <Button
            type="button"
            onClick={addEducation}
            variant="outline"
            className="w-full flex items-center justify-center gap-1.5 py-5 border-dashed border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-900"
          >
            <Plus className="w-4 h-4" />
            Add Education Entry
          </Button>
        </AccordionItem>

        {/* PROJECTS */}
        <AccordionItem 
          id="projects" 
          title="Projects" 
          subtitle="Your personal or work projects" 
          icon={Code2}
        >
          {projects.map((proj, index) => (
            <div key={proj.id} className="p-4 rounded-xl border border-slate-200/70 dark:border-slate-800/70 bg-white/40 dark:bg-slate-900/40 space-y-4 relative">
              <button
                type="button"
                onClick={() => removeProject(proj.id)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                aria-label="Remove project"
              >
                <Trash2 className="w-4.5 h-4.5" />
              </button>
              <span className="text-xs font-black text-slate-400">ENTRY #{index + 1}</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Project Name</label>
                  <Input
                    value={proj.name}
                    onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                    placeholder="e.g. Portfolio Website"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Tech Stack</label>
                  <Input
                    value={proj.techStack}
                    onChange={(e) => updateProject(proj.id, { techStack: e.target.value })}
                    placeholder="e.g. Next.js, React, Tailwind CSS"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-355">GitHub Link</label>
                  <Input
                    type="url"
                    value={proj.githubLink}
                    onChange={(e) => updateProject(proj.id, { githubLink: e.target.value })}
                    placeholder="https://github.com/..."
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Live Demo Link</label>
                  <Input
                    type="url"
                    value={proj.liveLink}
                    onChange={(e) => updateProject(proj.id, { liveLink: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Description</label>
                  <Textarea
                    value={proj.description}
                    onChange={(e) => updateProject(proj.id, { description: e.target.value })}
                    placeholder="Briefly describe what you built, achievements, or problem solved..."
                    className="min-h-20 resize-y"
                  />
                </div>
              </div>
            </div>
          ))}

          <Button
            type="button"
            onClick={addProject}
            variant="outline"
            className="w-full flex items-center justify-center gap-1.5 py-5 border-dashed border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-900"
          >
            <Plus className="w-4 h-4" />
            Add Project Entry
          </Button>
        </AccordionItem>

        {/* SKILLS */}
        <AccordionItem 
          id="skills" 
          title="Skills" 
          subtitle="Your core professional skill tags" 
          icon={Code2}
        >
          <div className="flex gap-2">
            <Input
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={handleSkillKeyDown}
              placeholder="e.g. React (Press Enter to add)"
              className="flex-1"
            />
            <Button type="button" onClick={handleAddSkill} className="bg-indigo-600 hover:bg-indigo-500 font-bold shrink-0">
              Add
            </Button>
          </div>
          
          {skills.length > 0 ? (
            <div className="flex flex-wrap gap-2 p-3 rounded-xl border border-slate-200/60 dark:border-slate-850 bg-slate-50/30 dark:bg-slate-950/20 max-h-48 overflow-y-auto">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-sm bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:border-rose-200 dark:hover:border-rose-950 hover:bg-rose-50/50 dark:hover:bg-rose-950/10 group cursor-default transition-all"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="text-slate-400 group-hover:text-rose-500 focus:outline-none"
                    aria-label={`Remove skill ${skill}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400 italic">No skills added yet. Add at least 5-8 skills for optimal ATS ranking.</p>
          )}
        </AccordionItem>

        {/* ACHIEVEMENTS */}
        <AccordionItem 
          id="achievements" 
          title="Achievements" 
          subtitle="Awards, honors, or noteworthy statistics" 
          icon={Award}
        >
          <div className="flex gap-2">
            <Input
              value={newAchievement}
              onChange={(e) => setNewAchievement(e.target.value)}
              placeholder="e.g. Won 1st place out of 50 teams at local Hackathon"
              className="flex-1"
            />
            <Button type="button" onClick={handleAddAchievement} className="bg-indigo-600 hover:bg-indigo-500 font-bold shrink-0">
              Add
            </Button>
          </div>

          <div className="space-y-2">
            {achievements.map((ach, index) => (
              <div key={index} className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200/50 dark:border-slate-800/50 bg-white/30 dark:bg-slate-900/30">
                <Input
                  value={ach}
                  onChange={(e) => updateAchievement(index, e.target.value)}
                  className="flex-1 border-none focus-visible:ring-0 p-0 shadow-none bg-transparent"
                />
                <button
                  type="button"
                  onClick={() => removeAchievement(index)}
                  className="p-1 rounded text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                  aria-label="Remove achievement"
                >
                  <Trash2 className="w-4.5 h-4.5" />
                </button>
              </div>
            ))}
            {achievements.length === 0 && (
              <p className="text-xs text-slate-400 dark:text-slate-550 italic">No achievements added yet.</p>
            )}
          </div>
        </AccordionItem>

        {/* CERTIFICATIONS */}
        <AccordionItem 
          id="certifications" 
          title="Certifications" 
          subtitle="Your professional certifications" 
          icon={ShieldCheck}
        >
          <div className="flex gap-2">
            <Input
              value={newCertification}
              onChange={(e) => setNewCertification(e.target.value)}
              placeholder="e.g. AWS Certified Solutions Architect"
              className="flex-1"
            />
            <Button type="button" onClick={handleAddCertification} className="bg-indigo-600 hover:bg-indigo-500 font-bold shrink-0">
              Add
            </Button>
          </div>

          <div className="space-y-2">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200/50 dark:border-slate-800/50 bg-white/30 dark:bg-slate-900/30">
                <Input
                  value={cert}
                  onChange={(e) => updateCertification(index, e.target.value)}
                  className="flex-1 border-none focus-visible:ring-0 p-0 shadow-none bg-transparent"
                />
                <button
                  type="button"
                  onClick={() => removeCertification(index)}
                  className="p-1 rounded text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                  aria-label="Remove certification"
                >
                  <Trash2 className="w-4.5 h-4.5" />
                </button>
              </div>
            ))}
            {certifications.length === 0 && (
              <p className="text-xs text-slate-400 dark:text-slate-550 italic">No certifications added yet.</p>
            )}
          </div>
        </AccordionItem>
      </div>
    </div>
  );
}
