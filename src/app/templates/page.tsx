'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useResumeStore } from '@/store/useResumeStore';
import { 
  LayoutTemplate, ArrowRight, ShieldCheck, Sparkles, 
  FileText, Briefcase, Award 
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export default function TemplatesPage() {
  const router = useRouter();
  const { setSelectedTemplate, initializeStore } = useResumeStore();

  useEffect(() => {
    initializeStore();
  }, [initializeStore]);

  const templates = [
    {
      id: 'modern',
      name: 'Modern Accent Layout',
      description: 'Sleek tech-focused layout featuring bold indigo highlights, high readability, and clean sections.',
      bestFor: 'Software Engineers, Product Managers, Tech Professionals',
      difficulty: 'ATS High Pass Rate',
      icon: Sparkles,
      color: 'from-indigo-500 to-purple-500',
    },
    {
      id: 'minimal',
      name: 'Elegant Minimalist',
      description: 'A classic minimalist layout with beautiful serif titles and compact horizontal spacing.',
      bestFor: 'Academic researchers, writers, designers, senior execs',
      difficulty: 'Highly readable print output',
      icon: FileText,
      color: 'from-emerald-500 to-teal-500',
    },
    {
      id: 'corporate',
      name: 'Corporate Executive',
      description: 'Traditional heavy black dividers, clean left alignments, structured and conservative columns.',
      bestFor: 'Finance, business administration, legal, consulting',
      difficulty: 'Strict institutional standards',
      icon: Briefcase,
      color: 'from-slate-650 to-slate-900',
    },
    {
      id: 'creative',
      name: 'Creative Sidebar',
      description: 'Two-column design separating core details and skills in a prominent highlighted sidebar.',
      bestFor: 'Marketers, UI/UX designers, copywriters, developers',
      difficulty: 'Engaging interactive visual split',
      icon: Award,
      color: 'from-pink-500 to-rose-500',
    },
  ] as const;

  const handleSelectTemplate = (templateId: typeof templates[number]['id']) => {
    setSelectedTemplate(templateId);
    router.push('/builder');
  };

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Background Glows */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold">
            <LayoutTemplate className="w-3.5 h-3.5" />
            Resume Templates
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Choose a Professional Design
          </h1>
          <p className="text-sm sm:text-base text-slate-550 dark:text-slate-400 leading-relaxed">
            All templates are structured using semantic headings and clean dividers to ensure full compatibility with Applicant Tracking Systems (ATS) and web standard screen readers.
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {templates.map((tpl) => {
            const Icon = tpl.icon;
            return (
              <motion.div
                key={tpl.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/40 p-6 sm:p-8 shadow-md hover:shadow-xl dark:shadow-slate-950/20 backdrop-blur-md hover:scale-101 hover:border-indigo-500/30 dark:hover:border-indigo-500/20 transition-all duration-300"
              >
                <div className="space-y-6">
                  {/* Icon & Heading */}
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${tpl.color} flex items-center justify-center text-white shadow-lg`}>
                      <Icon className="w-5.5 h-5.5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 border border-indigo-100/30 dark:border-indigo-900/30">
                      {tpl.difficulty}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {tpl.name}
                    </h3>
                    <p className="text-sm text-slate-550 dark:text-slate-400 leading-relaxed">
                      {tpl.description}
                    </p>
                  </div>

                  {/* Meta details */}
                  <div className="pt-4 border-t border-slate-200/40 dark:border-slate-800/40 space-y-2 text-xs">
                    <p className="text-slate-650 dark:text-slate-350">
                      <span className="font-bold text-slate-850 dark:text-slate-250">Best For:</span> {tpl.bestFor}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6">
                  <Button
                    onClick={() => handleSelectTemplate(tpl.id)}
                    className="w-full flex items-center justify-center gap-2 py-5 rounded-xl font-bold bg-indigo-650 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white shadow-md active:scale-98 transition-all"
                  >
                    Use This Template
                    <ArrowRight className="w-4.5 h-4.5" />
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ATS Warning Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-tr from-amber-50/80 via-white/80 to-amber-50/80 dark:from-slate-900/20 dark:via-slate-900/40 dark:to-slate-900/20 border border-amber-200/50 dark:border-amber-900/30 text-slate-800 dark:text-slate-250 flex flex-col md:flex-row items-center gap-4 max-w-4xl mx-auto backdrop-blur-md">
          <div className="w-12 h-12 shrink-0 rounded-xl bg-amber-100 dark:bg-amber-950/20 flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-sm">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-bold text-slate-900 dark:text-white">Why ATS-friendliness matters?</h4>
            <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed">
              Over 95% of Fortune 500 companies use Applicant Tracking Systems (ATS) to filter candidate profiles. All templates in ResumeCraft AI strictly adhere to horizontal flow rules, avoiding complex graphic elements that render text unparsable.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
