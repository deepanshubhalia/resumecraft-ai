'use client';

import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

export default function ResumePreview() {
  const { resumeData, selectedTemplate } = useResumeStore();
  const { personalInfo, summary, education, skills, projects, experience, achievements, certifications } = resumeData;

  // Helper to check if sections are empty
  const hasContactInfo = Object.values(personalInfo).some(val => val !== '');
  const hasEducation = education.length > 0;
  const hasSkills = skills.length > 0;
  const hasProjects = projects.length > 0;
  const hasExperience = experience.length > 0;
  const hasAchievements = achievements.length > 0;
  const hasCertifications = certifications.length > 0;

  // Render icons for contact links
  const ContactItem = ({ icon: Icon, text, href }: { icon: any, text: string, href?: string }) => {
    if (!text) return null;
    const content = (
      <span className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-800 text-[11px] sm:text-xs">
        <Icon className="w-3.5 h-3.5 text-slate-500 shrink-0 print:text-black" />
        <span className="truncate">{text}</span>
      </span>
    );
    if (href) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-indigo-600 print:text-black">
          {content}
        </a>
      );
    }
    return content;
  };

  // ==========================================
  // 1. MODERN TEMPLATE
  // ==========================================
  const ModernTemplate = () => (
    <div className="font-sans text-black leading-relaxed space-y-6">
      {/* Header */}
      <div className="border-b-2 border-indigo-600 dark:border-indigo-600 pb-4 flex flex-col md:flex-row md:justify-between md:items-end gap-3 print:flex-row print:justify-between print:items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-none">
            {personalInfo.fullName || 'Your Full Name'}
          </h1>
          {experience[0] && (
            <p className="text-indigo-600 font-bold text-sm mt-1 uppercase tracking-wide">
              {experience[0].role}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 md:max-w-md md:justify-end print:max-w-md print:justify-end">
          <ContactItem icon={Mail} text={personalInfo.email} href={personalInfo.email ? `mailto:${personalInfo.email}` : undefined} />
          <ContactItem icon={Phone} text={personalInfo.phone} />
          <ContactItem icon={MapPin} text={personalInfo.location} />
          <ContactItem icon={Linkedin} text={personalInfo.linkedinUrl} href={personalInfo.linkedinUrl} />
          <ContactItem icon={Github} text={personalInfo.githubUrl} href={personalInfo.githubUrl} />
          <ContactItem icon={Globe} text={personalInfo.portfolioUrl} href={personalInfo.portfolioUrl} />
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="space-y-1.5">
          <h2 className="text-xs font-black text-indigo-600 tracking-widest uppercase">Professional Summary</h2>
          <p className="text-slate-800 text-xs leading-relaxed text-justify">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {hasExperience && (
        <div className="space-y-3">
          <h2 className="text-xs font-black text-indigo-600 tracking-widest uppercase border-b border-slate-200 pb-1">Experience</h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex justify-between items-start text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{exp.role}</span>
                    <span className="text-slate-500 mx-1.5">|</span>
                    <span className="font-semibold text-slate-700">{exp.company}</span>
                  </div>
                  <span className="text-slate-500 font-medium shrink-0">{exp.duration}</span>
                </div>
                {exp.responsibilities && (
                  <p className="text-slate-700 text-xs whitespace-pre-line pl-3 border-l-2 border-slate-100 leading-relaxed text-justify">
                    {exp.responsibilities}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {hasProjects && (
        <div className="space-y-3">
          <h2 className="text-xs font-black text-indigo-600 tracking-widest uppercase border-b border-slate-200 pb-1">Projects</h2>
          <div className="space-y-4">
            {projects.map((proj) => (
              <div key={proj.id} className="space-y-1">
                <div className="flex justify-between items-start text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{proj.name}</span>
                    {proj.techStack && (
                      <>
                        <span className="text-slate-500 mx-1.5">|</span>
                        <span className="text-slate-600 italic font-medium">{proj.techStack}</span>
                      </>
                    )}
                  </div>
                  <div className="flex gap-2 text-[10px] text-slate-500 font-bold shrink-0">
                    {proj.githubLink && <a href={proj.githubLink} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>}
                    {proj.liveLink && <a href={proj.liveLink} target="_blank" rel="noopener noreferrer" className="hover:underline">Live Demo</a>}
                  </div>
                </div>
                {proj.description && (
                  <p className="text-slate-700 text-xs pl-3 border-l-2 border-slate-100 text-justify">{proj.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {hasEducation && (
        <div className="space-y-3">
          <h2 className="text-xs font-black text-indigo-600 tracking-widest uppercase border-b border-slate-200 pb-1">Education</h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start text-xs">
                <div>
                  <span className="font-bold text-slate-900">{edu.degree}</span>
                  <span className="text-slate-500 mx-1.5">|</span>
                  <span className="font-medium text-slate-700">{edu.college}</span>
                  {edu.cgpa && (
                    <span className="text-slate-600 ml-2 font-semibold">({edu.cgpa})</span>
                  )}
                </div>
                <span className="text-slate-500 font-medium shrink-0">
                  {edu.startYear} - {edu.endYear}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {hasSkills && (
        <div className="space-y-2">
          <h2 className="text-xs font-black text-indigo-600 tracking-widest uppercase border-b border-slate-200 pb-1">Skills</h2>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span key={skill} className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 text-[10px] font-bold border border-slate-200/50 print:bg-slate-50 print:text-black">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Achievements & Certifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2">
        {hasAchievements && (
          <div className="space-y-2">
            <h2 className="text-xs font-black text-indigo-600 tracking-widest uppercase border-b border-slate-200 pb-1">Achievements</h2>
            <ul className="list-disc list-inside text-slate-700 text-xs space-y-1 pl-1">
              {achievements.map((ach, idx) => (
                <li key={idx} className="leading-relaxed">{ach}</li>
              ))}
            </ul>
          </div>
        )}
        {hasCertifications && (
          <div className="space-y-2">
            <h2 className="text-xs font-black text-indigo-600 tracking-widest uppercase border-b border-slate-200 pb-1">Certifications</h2>
            <ul className="list-disc list-inside text-slate-700 text-xs space-y-1 pl-1">
              {certifications.map((cert, idx) => (
                <li key={idx} className="leading-relaxed">{cert}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );

  // ==========================================
  // 2. MINIMAL TEMPLATE (Elegant Serif headers, clean spacing)
  // ==========================================
  const MinimalTemplate = () => (
    <div className="font-serif text-slate-900 leading-relaxed space-y-6">
      {/* Centered Header */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-normal tracking-tight text-slate-950 font-serif leading-none">
          {personalInfo.fullName || 'Your Full Name'}
        </h1>
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-slate-600 text-[11px] sm:text-xs">
          {personalInfo.email && <span className="hover:underline"><a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.linkedinUrl && <a href={personalInfo.linkedinUrl} className="hover:underline">• LinkedIn</a>}
          {personalInfo.githubUrl && <a href={personalInfo.githubUrl} className="hover:underline">• GitHub</a>}
          {personalInfo.portfolioUrl && <a href={personalInfo.portfolioUrl} className="hover:underline">• Portfolio</a>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="space-y-1 border-t border-slate-200 pt-3">
          <p className="text-slate-800 text-xs leading-relaxed text-justify italic">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {hasExperience && (
        <div className="space-y-3 border-t border-slate-200 pt-3">
          <h2 className="text-xs font-bold text-slate-950 tracking-wider uppercase">Professional Experience</h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex justify-between items-baseline text-xs font-serif">
                  <div>
                    <span className="font-bold text-slate-950">{exp.company}</span>
                    <span className="text-slate-500 mx-2">—</span>
                    <span className="italic text-slate-700">{exp.role}</span>
                  </div>
                  <span className="text-slate-500 text-[11px] italic shrink-0">{exp.duration}</span>
                </div>
                {exp.responsibilities && (
                  <p className="text-slate-850 text-xs whitespace-pre-line pl-4 text-justify font-sans leading-relaxed">
                    {exp.responsibilities}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {hasProjects && (
        <div className="space-y-3 border-t border-slate-200 pt-3">
          <h2 className="text-xs font-bold text-slate-950 tracking-wider uppercase">Selected Projects</h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="space-y-0.5">
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <span className="font-bold text-slate-950">{proj.name}</span>
                    {proj.techStack && (
                      <span className="text-slate-650 italic text-[11px] ml-2">({proj.techStack})</span>
                    )}
                  </div>
                  <div className="flex gap-2 text-[10px] text-slate-550 italic font-sans shrink-0">
                    {proj.githubLink && <a href={proj.githubLink} className="hover:underline">GitHub</a>}
                    {proj.liveLink && <a href={proj.liveLink} className="hover:underline">Live</a>}
                  </div>
                </div>
                {proj.description && (
                  <p className="text-slate-800 text-xs pl-4 font-sans text-justify leading-relaxed">{proj.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {hasEducation && (
        <div className="space-y-3 border-t border-slate-200 pt-3">
          <h2 className="text-xs font-bold text-slate-950 tracking-wider uppercase">Education</h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline text-xs">
                <div>
                  <span className="font-bold text-slate-950">{edu.college}</span>
                  <span className="text-slate-500 mx-2">—</span>
                  <span className="text-slate-800">{edu.degree}</span>
                  {edu.cgpa && <span className="text-slate-600 ml-2 font-medium">({edu.cgpa})</span>}
                </div>
                <span className="text-slate-500 text-[11px] italic shrink-0">{edu.startYear} - {edu.endYear}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {hasSkills && (
        <div className="space-y-1.5 border-t border-slate-200 pt-3">
          <h2 className="text-xs font-bold text-slate-950 tracking-wider uppercase">Skills</h2>
          <p className="text-slate-800 text-xs font-sans leading-relaxed">
            {skills.join(', ')}
          </p>
        </div>
      )}

      {/* Achievements / Certifications */}
      {(hasAchievements || hasCertifications) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-200 pt-3 print:grid-cols-2">
          {hasAchievements && (
            <div className="space-y-1.5">
              <h2 className="text-xs font-bold text-slate-950 tracking-wider uppercase">Achievements</h2>
              <ul className="list-disc list-inside text-slate-800 text-xs font-sans space-y-0.5">
                {achievements.map((ach, idx) => (
                  <li key={idx} className="leading-relaxed">{ach}</li>
                ))}
              </ul>
            </div>
          )}
          {hasCertifications && (
            <div className="space-y-1.5">
              <h2 className="text-xs font-bold text-slate-950 tracking-wider uppercase">Certifications</h2>
              <ul className="list-disc list-inside text-slate-800 text-xs font-sans space-y-0.5">
                {certifications.map((cert, idx) => (
                  <li key={idx} className="leading-relaxed">{cert}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );

  // ==========================================
  // 3. CORPORATE TEMPLATE (Highly structured, conservative layout)
  // ==========================================
  const CorporateTemplate = () => (
    <div className="font-sans text-black leading-relaxed space-y-5">
      {/* Centered Name and Bold Rules */}
      <div className="text-center pb-2 border-b border-black">
        <h1 className="text-2xl font-bold tracking-tight text-black uppercase leading-none">
          {personalInfo.fullName || 'Your Full Name'}
        </h1>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-0.5 text-black text-[11px] font-medium mt-1">
          {personalInfo.email && <span className="underline"><a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.linkedinUrl && <a href={personalInfo.linkedinUrl} className="underline">LinkedIn</a>}
          {personalInfo.githubUrl && <a href={personalInfo.githubUrl} className="underline">GitHub</a>}
          {personalInfo.portfolioUrl && <a href={personalInfo.portfolioUrl} className="underline">Portfolio</a>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="space-y-1">
          <h2 className="text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-0.5">Professional Profile</h2>
          <p className="text-black text-xs leading-relaxed text-justify">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {hasExperience && (
        <div className="space-y-3">
          <h2 className="text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-0.5">Experience</h2>
          <div className="space-y-3">
            {experience.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex justify-between items-baseline text-xs font-bold">
                  <div>
                    <span>{exp.role.toUpperCase()}</span>
                    <span className="font-medium mx-1">—</span>
                    <span className="font-semibold text-slate-800">{exp.company}</span>
                  </div>
                  <span className="font-medium text-slate-650 shrink-0">{exp.duration}</span>
                </div>
                {exp.responsibilities && (
                  <div className="text-black text-xs whitespace-pre-line pl-4 list-item list-none text-justify leading-relaxed">
                    {exp.responsibilities}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {hasProjects && (
        <div className="space-y-3">
          <h2 className="text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-0.5">Technical Projects</h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="space-y-1">
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <span className="font-bold text-black">{proj.name}</span>
                    {proj.techStack && (
                      <span className="text-slate-700 italic ml-1">({proj.techStack})</span>
                    )}
                  </div>
                  <div className="flex gap-2 text-[10px] text-slate-600 font-medium shrink-0">
                    {proj.githubLink && <a href={proj.githubLink} className="underline">Source</a>}
                    {proj.liveLink && <a href={proj.liveLink} className="underline">Live</a>}
                  </div>
                </div>
                {proj.description && (
                  <p className="text-black text-xs pl-4 text-justify leading-relaxed">{proj.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {hasEducation && (
        <div className="space-y-2">
          <h2 className="text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-0.5">Education</h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline text-xs">
                <div>
                  <span className="font-bold text-black">{edu.college}</span>
                  <span className="mx-2">—</span>
                  <span className="text-slate-900">{edu.degree}</span>
                  {edu.cgpa && <span className="font-bold ml-1">({edu.cgpa})</span>}
                </div>
                <span className="text-slate-700 font-medium shrink-0">{edu.startYear} - {edu.endYear}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {hasSkills && (
        <div className="space-y-1.5">
          <h2 className="text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-0.5">Skills</h2>
          <p className="text-black text-xs leading-relaxed">
            {skills.join(' • ')}
          </p>
        </div>
      )}

      {/* Achievements / Certifications */}
      {(hasAchievements || hasCertifications) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2">
          {hasAchievements && (
            <div className="space-y-1.5">
              <h2 className="text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-0.5">Key Achievements</h2>
              <ul className="list-disc list-inside text-black text-xs space-y-0.5">
                {achievements.map((ach, idx) => (
                  <li key={idx} className="leading-relaxed">{ach}</li>
                ))}
              </ul>
            </div>
          )}
          {hasCertifications && (
            <div className="space-y-1.5">
              <h2 className="text-xs font-bold text-black uppercase tracking-wider border-b border-black pb-0.5">Certifications</h2>
              <ul className="list-disc list-inside text-black text-xs space-y-0.5">
                {certifications.map((cert, idx) => (
                  <li key={idx} className="leading-relaxed">{cert}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );

  // ==========================================
  // 4. CREATIVE TEMPLATE (Left sidebar highlights, modern styling)
  // ==========================================
  const CreativeTemplate = () => (
    <div className="font-sans text-black leading-relaxed">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:grid-cols-3">
        {/* Left Sidebar */}
        <div className="md:col-span-1 border-r-0 md:border-r border-slate-200/80 pr-0 md:pr-6 space-y-6 flex flex-col print:col-span-1 print:border-r print:pr-6">
          {/* Header Block */}
          <div className="space-y-2">
            <h1 className="text-2xl font-black text-slate-900 leading-tight">
              {personalInfo.fullName || 'Your Full Name'}
            </h1>
            {experience[0] && (
              <span className="inline-block px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 text-[10px] font-bold tracking-wider uppercase border border-indigo-100 print:bg-slate-50 print:border-black print:text-black">
                {experience[0].role}
              </span>
            )}
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-indigo-600 tracking-wider uppercase">Contact</h3>
            <div className="flex flex-col gap-2">
              <ContactItem icon={Mail} text={personalInfo.email} href={personalInfo.email ? `mailto:${personalInfo.email}` : undefined} />
              <ContactItem icon={Phone} text={personalInfo.phone} />
              <ContactItem icon={MapPin} text={personalInfo.location} />
              <ContactItem icon={Linkedin} text={personalInfo.linkedinUrl} href={personalInfo.linkedinUrl} />
              <ContactItem icon={Github} text={personalInfo.githubUrl} href={personalInfo.githubUrl} />
              <ContactItem icon={Globe} text={personalInfo.portfolioUrl} href={personalInfo.portfolioUrl} />
            </div>
          </div>

          {/* Skills */}
          {hasSkills && (
            <div className="space-y-3">
              <h3 className="text-xs font-black text-indigo-600 tracking-wider uppercase">Skills</h3>
              <div className="flex flex-wrap gap-1">
                {skills.map((skill) => (
                  <span key={skill} className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 text-[9px] font-bold border border-slate-200/50 print:bg-slate-50 print:text-black">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {hasCertifications && (
            <div className="space-y-3">
              <h3 className="text-xs font-black text-indigo-600 tracking-wider uppercase">Certifications</h3>
              <ul className="space-y-1.5">
                {certifications.map((cert, idx) => (
                  <li key={idx} className="text-slate-800 text-[11px] leading-relaxed border-l-2 border-slate-200 pl-2">
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Main Body */}
        <div className="md:col-span-2 space-y-6 print:col-span-2">
          {/* Summary */}
          {summary && (
            <div className="space-y-2">
              <h3 className="text-xs font-black text-indigo-600 tracking-wider uppercase pb-0.5 border-b border-slate-100">About Me</h3>
              <p className="text-slate-800 text-xs leading-relaxed text-justify">{summary}</p>
            </div>
          )}

          {/* Work Experience */}
          {hasExperience && (
            <div className="space-y-4">
              <h3 className="text-xs font-black text-indigo-600 tracking-wider uppercase pb-0.5 border-b border-slate-100">Work Experience</h3>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id} className="space-y-1">
                    <div className="flex justify-between items-baseline text-xs">
                      <div>
                        <span className="font-extrabold text-slate-900">{exp.role}</span>
                        <span className="text-slate-400 mx-1.5">at</span>
                        <span className="font-semibold text-slate-700">{exp.company}</span>
                      </div>
                      <span className="text-slate-500 font-semibold text-[10px] shrink-0">{exp.duration}</span>
                    </div>
                    {exp.responsibilities && (
                      <p className="text-slate-700 text-xs leading-relaxed text-justify pl-3 border-l-2 border-indigo-100 whitespace-pre-line">
                        {exp.responsibilities}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {hasProjects && (
            <div className="space-y-4">
              <h3 className="text-xs font-black text-indigo-600 tracking-wider uppercase pb-0.5 border-b border-slate-100">Projects</h3>
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="space-y-1">
                    <div className="flex justify-between items-baseline text-xs">
                      <div>
                        <span className="font-extrabold text-slate-900">{proj.name}</span>
                        {proj.techStack && (
                          <span className="text-indigo-600 font-bold ml-1.5 text-[10px]">[{proj.techStack}]</span>
                        )}
                      </div>
                      <div className="flex gap-2 text-[10px] text-slate-500 font-bold shrink-0">
                        {proj.githubLink && <a href={proj.githubLink} className="hover:underline">GitHub</a>}
                        {proj.liveLink && <a href={proj.liveLink} className="hover:underline">Live</a>}
                      </div>
                    </div>
                    {proj.description && (
                      <p className="text-slate-700 text-xs leading-relaxed text-justify pl-3 border-l border-slate-200">{proj.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {hasEducation && (
            <div className="space-y-3">
              <h3 className="text-xs font-black text-indigo-600 tracking-wider uppercase pb-0.5 border-b border-slate-100">Education</h3>
              <div className="space-y-2.5">
                {education.map((edu) => (
                  <div key={edu.id} className="flex justify-between items-baseline text-xs">
                    <div>
                      <span className="font-extrabold text-slate-900">{edu.degree}</span>
                      <span className="text-slate-400 mx-1.5">at</span>
                      <span className="font-semibold text-slate-700">{edu.college}</span>
                      {edu.cgpa && <span className="font-bold text-slate-600 ml-1.5">({edu.cgpa})</span>}
                    </div>
                    <span className="text-slate-550 font-bold text-[10px] shrink-0">{edu.startYear} - {edu.endYear}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Achievements */}
          {hasAchievements && (
            <div className="space-y-3">
              <h3 className="text-xs font-black text-indigo-600 tracking-wider uppercase pb-0.5 border-b border-slate-100">Achievements</h3>
              <ul className="list-disc list-inside text-slate-800 text-xs space-y-1">
                {achievements.map((ach, idx) => (
                  <li key={idx} className="leading-relaxed">{ach}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Template switch controller
  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'modern':
        return <ModernTemplate />;
      case 'minimal':
        return <MinimalTemplate />;
      case 'corporate':
        return <CorporateTemplate />;
      case 'creative':
        return <CreativeTemplate />;
      default:
        return <ModernTemplate />;
    }
  };

  // If no details filled in
  const isDataEmpty = !hasContactInfo && !summary && !hasEducation && !hasSkills && !hasProjects && !hasExperience && !hasAchievements && !hasCertifications;

  return (
    <div className="w-full flex justify-center py-2">
      <div 
        id="resume-preview-pdf"
        className="w-full max-w-[800px] aspect-[1/1.414] min-h-[1130px] bg-white text-black p-8 sm:p-12 shadow-xl border border-slate-200/50 dark:border-slate-800/10 rounded-2xl select-text transition-all duration-300 print:shadow-none print:border-none print:p-0 print:m-0 print:aspect-auto print:min-h-0"
      >
        {isDataEmpty ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-4">
              <Mail className="w-8 h-8 text-slate-350" />
            </div>
            <h3 className="font-bold text-lg text-slate-700">No Content Added Yet</h3>
            <p className="text-xs max-w-sm mt-1 text-slate-500">
              Start typing your details in the editor panel or click <span className="font-bold text-indigo-500">Import Sample Data</span> to see a pre-filled layout immediately.
            </p>
          </div>
        ) : (
          renderTemplate()
        )}
      </div>
    </div>
  );
}
