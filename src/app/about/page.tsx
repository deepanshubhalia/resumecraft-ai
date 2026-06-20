'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Sparkles, ShieldCheck, PenTool, LayoutTemplate, 
  HelpCircle, CheckCircle2, Bookmark, Lightbulb, 
  Users, Award, Mail
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const principles = [
    {
      icon: ShieldCheck,
      title: 'Full ATS Compatibility',
      desc: 'ATS systems parse files from top to bottom, left to right. Our templates follow structural standards that ensure text chunks, bullet points, and headers are parsed correctly by corporate screening engines.',
      color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/20'
    },
    {
      icon: Users,
      title: 'Built for Candidates',
      desc: 'We believe professional resume building should be accessible to everyone. ResumeCraft AI offers complete features, modern themes, and scoring calculations completely free with no registration walls.',
      color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20'
    },
    {
      icon: Lightbulb,
      title: 'Local and Secure',
      desc: 'Your private credentials (phone, email, history) are yours alone. All workspace inputs are stored locally in your browser. No third-party servers store your data, ensuring complete security.',
      color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20'
    }
  ];

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Background glow animations */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold">
            <HelpCircle className="w-3.5 h-3.5" />
            About ResumeCraft AI
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Designed for Digital Heroes
          </h1>
          <p className="text-sm sm:text-base text-slate-550 dark:text-slate-400 leading-relaxed">
            Discover the design guidelines, structural principles, and ATS scanning configurations behind our free, offline-first resume workspace.
          </p>
        </div>

        {/* Section 1: Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {principles.map((pr, idx) => {
            const Icon = pr.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-2xl border border-slate-200/50 dark:border-slate-800/40 bg-white/40 dark:bg-slate-900/40 p-6 shadow-sm backdrop-blur-md"
              >
                <div className={`w-10 h-10 rounded-xl ${pr.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-2">{pr.title}</h3>
                <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed text-justify">{pr.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Section 2: Guide */}
        <div className="p-6 sm:p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40 space-y-6 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Bookmark className="w-6 h-6 text-indigo-500" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">ATS Optimization Guide</h2>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-350 leading-relaxed">
            <p>
              When applying to modern job portals, your CV is processed by an Applicant Tracking System. Follow these core tips to maximize your pass rating:
            </p>
            <ul className="space-y-3 pl-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900 dark:text-white font-bold">Use Standard Headings:</strong> Avoid creative titles like "Where I studied." Stick to standard phrases such as "Education," "Experience," "Skills," and "Projects" which parsers are trained to recognize.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900 dark:text-white font-bold">Incorporate Technical Keywords:</strong> List frameworks, languages, and methodologies natively inside experience descriptions and your dedicated skills panel. ATS matches candidates by counting these occurrences.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900 dark:text-white font-bold">Avoid Images and Text Boxes:</strong> Never save your contact details or experience inside graphic text boxes or shape labels, as standard PDF readers and ATS engines read these as blank canvases.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 3: Project Info & Contact Developer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* About This Project Card */}
          <div className="p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40 space-y-4 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <Award className="w-5.5 h-5.5 text-indigo-500" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">About This Project</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-350 leading-relaxed text-justify">
              This project was built as part of the Digital Heroes Developer Trial Task. It serves as a fully responsive, modern web application showcase demonstrating high-fidelity frontend execution, state synchronization, dynamic client-side PDF downloads, and custom ATS analyzer scoring configurations.
            </p>
          </div>

          {/* Contact Developer Card */}
          <div className="p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40 space-y-4 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <Mail className="w-5.5 h-5.5 text-indigo-500" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Contact Developer</h2>
            </div>
            <div className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-350">
              <p className="font-semibold text-slate-900 dark:text-white">
                Developer Name: <span className="font-medium">Deepanshu Bhalia</span>
              </p>
              <p className="flex items-center gap-1.5 flex-wrap">
                <span>Email Address:</span>
                <a 
                  href="mailto:deepanshubhalia1234@gmail.com" 
                  className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-350 transition-colors underline underline-offset-4 font-semibold"
                >
                  deepanshubhalia1234@gmail.com
                </a>
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 pt-1">
                Reach out for inquiries, feedback, or trial task reviews.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center pt-4">
          <Link
            href="/builder"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md active:scale-98 transition-all"
          >
            Create Resume Now
            <PenTool className="w-5 h-5 text-indigo-200" />
          </Link>
        </div>

      </div>
    </div>
  );
}
