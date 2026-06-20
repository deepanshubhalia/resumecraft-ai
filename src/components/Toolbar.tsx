'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { 
  Download, Printer, Copy, Check, LayoutTemplate, 
  Sparkles, FileText, ChevronDown 
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Toolbar() {
  const { resumeData, selectedTemplate, setSelectedTemplate } = useResumeStore();
  const [isCopied, setIsCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const templatesList = [
    { id: 'modern', name: 'Modern' },
    { id: 'minimal', name: 'Minimal' },
    { id: 'corporate', name: 'Corporate' },
    { id: 'creative', name: 'Creative' },
  ] as const;

  const handleCopyAsText = async () => {
    const { personalInfo, summary, education, skills, projects, experience, achievements, certifications } = resumeData;
    
    let text = `=========================================\n`;
    text += `${(personalInfo.fullName || 'RESUME').toUpperCase()}\n`;
    text += `=========================================\n`;
    if (personalInfo.email || personalInfo.phone || personalInfo.location) {
      text += `Contact: ${personalInfo.email || ''} | ${personalInfo.phone || ''} | ${personalInfo.location || ''}\n`;
    }
    if (personalInfo.linkedinUrl || personalInfo.githubUrl || personalInfo.portfolioUrl) {
      text += `Profiles: ${personalInfo.linkedinUrl || ''} ${personalInfo.githubUrl || ''} ${personalInfo.portfolioUrl || ''}\n`;
    }
    text += `\n`;
    
    if (summary) {
      text += `PROFESSIONAL SUMMARY\n`;
      text += `--------------------\n`;
      text += `${summary}\n\n`;
    }
    
    if (experience.length > 0) {
      text += `EXPERIENCE\n`;
      text += `----------\n`;
      experience.forEach(exp => {
        text += `• ${exp.role} at ${exp.company} (${exp.duration})\n`;
        text += `  ${exp.responsibilities.replace(/\n/g, '\n  ')}\n\n`;
      });
    }
    
    if (projects.length > 0) {
      text += `PROJECTS\n`;
      text += `--------\n`;
      projects.forEach(proj => {
        text += `• ${proj.name} [Tech Stack: ${proj.techStack}]\n`;
        text += `  ${proj.description}\n`;
        if (proj.githubLink || proj.liveLink) {
          text += `  Links: ${proj.githubLink || ''} ${proj.liveLink || ''}\n`;
        }
        text += `\n`;
      });
    }
    
    if (education.length > 0) {
      text += `EDUCATION\n`;
      text += `---------\n`;
      education.forEach(edu => {
        text += `• ${edu.degree} - ${edu.college} (${edu.startYear} - ${edu.endYear})\n`;
        if (edu.cgpa) text += `  CGPA/GPA: ${edu.cgpa}\n`;
        text += `\n`;
      });
    }
    
    if (skills.length > 0) {
      text += `SKILLS\n`;
      text += `------\n`;
      text += `${skills.join(', ')}\n\n`;
    }
    
    if (achievements.length > 0) {
      text += `ACHIEVEMENTS\n`;
      text += `------------\n`;
      achievements.forEach(ach => {
        text += `• ${ach}\n`;
      });
      text += `\n`;
    }
    
    if (certifications.length > 0) {
      text += `CERTIFICATIONS\n`;
      text += `--------------\n`;
      certifications.forEach(cert => {
        text += `• ${cert}\n`;
      });
      text += `\n`;
    }

    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (e) {
      console.error('Failed to copy text', e);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    if (typeof window === 'undefined') return;
    
    setIsDownloading(true);
    try {
      const html2pdf = (await import('html2pdf.js' as any)).default;
      const element = document.getElementById('resume-preview-pdf');
      
      if (!element) {
        throw new Error('Preview container not found');
      }

      // Temporarily add a printing class to element to fix scale or margins if needed
      element.classList.add('printing-pdf');

      const name = resumeData.personalInfo.fullName || 'Resume';
      const opt = {
        margin: [8, 8, 8, 8], // standard A4 page margin in mm
        filename: `${name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_resume.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
          scale: 2, 
          useCORS: true, 
          letterRendering: true,
          scrollY: 0
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
      };

      await html2pdf().set(opt).from(element).save();
      element.classList.remove('printing-pdf');
    } catch (err) {
      console.error('Error generating PDF:', err);
      alert('Error building PDF. Try standard print instead.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/50 backdrop-blur-md">
      
      {/* Template Selector */}
      <div className="flex items-center gap-2">
        <LayoutTemplate className="w-4 h-4 text-indigo-500" />
        <span className="text-xs font-black text-slate-500 uppercase tracking-wider mr-2">Template</span>
        <div className="flex flex-wrap gap-1 bg-slate-100/60 dark:bg-slate-950/40 p-1 rounded-xl border border-slate-200/30 dark:border-slate-800/30">
          {templatesList.map((tpl) => {
            const isSelected = selectedTemplate === tpl.id;
            return (
              <button
                key={tpl.id}
                onClick={() => setSelectedTemplate(tpl.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                  isSelected
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm border border-slate-200/30 dark:border-slate-800/30'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tpl.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Toolbar Actions */}
      <div className="flex items-center flex-wrap gap-2">
        
        {/* Copy as Text Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopyAsText}
          className="flex items-center gap-1.5 font-bold h-9 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-900"
          title="Copy formatted resume text to clipboard"
        >
          {isCopied ? (
            <>
              <Check className="w-4 h-4 text-emerald-500" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Text
            </>
          )}
        </Button>

        {/* Print Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={handlePrint}
          className="flex items-center gap-1.5 font-bold h-9 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-900"
          title="Print using browser settings"
        >
          <Printer className="w-4 h-4" />
          Print
        </Button>

        {/* Download PDF Button */}
        <Button
          onClick={handleDownloadPDF}
          disabled={isDownloading}
          size="sm"
          className="flex items-center gap-1.5 font-bold h-9 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-md shadow-indigo-600/10 hover:shadow-lg hover:shadow-indigo-600/20 active:scale-98 disabled:opacity-50 shrink-0"
          title="Download professional PDF file"
        >
          <Download className="w-4 h-4" />
          {isDownloading ? 'Generating...' : 'Download PDF'}
        </Button>

      </div>
    </div>
  );
}
