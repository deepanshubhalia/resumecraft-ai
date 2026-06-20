'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Sparkles, FileText, CheckCircle2, ShieldAlert, 
  ArrowRight, Download, Zap, RefreshCw, LayoutTemplate 
} from 'lucide-react';

export default function Home() {
  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const featureList = [
    {
      icon: Zap,
      title: 'Instant ATS Scoring',
      desc: 'Get live score reports and suggestions to align your resume with recruiter tracking systems.',
      color: 'from-amber-500 to-orange-500',
    },
    {
      icon: LayoutTemplate,
      title: 'Premium PDF Templates',
      desc: 'Switch between Modern, Minimal, Corporate, and Creative templates instantly with perfect print formatting.',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: RefreshCw,
      title: 'Auto-Save Local Storage',
      desc: 'All edits are saved securely to your local browser storage. No login required, maximum privacy.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Download,
      title: '100% Free Exports',
      desc: 'Download high-fidelity PDFs, print directly, or copy your resume text to clipboard without premium paywalls.',
      color: 'from-pink-500 to-rose-500',
    },
  ];

  return (
    <div className="relative overflow-hidden min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -z-10 dark:bg-indigo-500/5 animate-pulse" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl -z-10 dark:bg-purple-500/5" />
      <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl -z-10 dark:bg-pink-500/5" />

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        
        {/* Animated Pill Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-indigo-200/50 dark:border-indigo-900/40 bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 text-xs font-bold mb-6 backdrop-blur-sm"
        >
          <Sparkles className="w-3.5 h-3.5" />
          The Web's Premier Free Resume Builder
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl leading-tight"
        >
          Build{' '}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            ATS-Friendly
          </span>{' '}
          Professional Resumes in Minutes
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mt-6 leading-relaxed"
        >
          ResumeCraft AI optimizes your technical profiles, rates keyword densities, and generates high-fidelity PDFs. Complete, instant, and 100% free.
        </motion.p>

        {/* Hero CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mt-10 justify-center w-full max-w-md"
        >
          <Link
            href="/builder"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-xl shadow-indigo-500/10 hover:shadow-indigo-500/20 active:scale-98 transition-all"
          >
            Create Resume
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/templates"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-bold text-slate-700 dark:text-slate-200 bg-white/60 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 hover:bg-slate-100/60 dark:hover:bg-slate-900/60 backdrop-blur-md transition-colors"
          >
            View Templates
          </Link>
        </motion.div>

        {/* Floating Mockup Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, type: 'spring', stiffness: 50 }}
          className="mt-16 sm:mt-20 w-full max-w-5xl rounded-3xl border border-slate-250 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 p-4 shadow-2xl backdrop-blur-md relative"
        >
          <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-inner bg-slate-100 dark:bg-slate-950 aspect-[16/10] flex items-center justify-center relative">
            
            {/* Mock layout representation inside */}
            <div className="absolute inset-x-0 top-0 h-12 bg-white/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[11px] font-bold text-slate-400">resumecraft-ai.vercel.app/builder</span>
              <div className="w-16" />
            </div>

            <div className="w-full h-full pt-12 flex gap-4 p-4">
              {/* Mock Form */}
              <div className="w-2/5 h-full rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/50 dark:border-slate-850 p-4 hidden md:flex flex-col gap-3">
                <div className="w-1/3 h-4 bg-slate-200 dark:bg-slate-850 rounded" />
                <div className="w-full h-8 bg-slate-100 dark:bg-slate-850/50 rounded-lg" />
                <div className="w-full h-8 bg-slate-100 dark:bg-slate-850/50 rounded-lg" />
                <div className="w-2/3 h-4 bg-slate-200 dark:bg-slate-850 rounded mt-2" />
                <div className="w-full h-20 bg-slate-100 dark:bg-slate-850/50 rounded-lg" />
              </div>
              {/* Mock Preview */}
              <div className="flex-1 h-full rounded-xl bg-white border border-slate-200/80 p-6 flex flex-col gap-3 shadow-md">
                <div className="w-1/2 h-5 bg-slate-200 rounded self-center" />
                <div className="w-2/3 h-2.5 bg-slate-100 rounded self-center" />
                <div className="w-full h-[1px] bg-slate-200 my-2" />
                <div className="w-1/4 h-3 bg-indigo-100 rounded" />
                <div className="w-full h-2.5 bg-slate-100 rounded" />
                <div className="w-full h-2.5 bg-slate-100 rounded" />
                <div className="w-5/6 h-2.5 bg-slate-100 rounded" />
              </div>
            </div>

          </div>
        </motion.div>
      </section>

      {/* Features Showcase Section */}
      <section className="py-20 bg-slate-100/50 dark:bg-slate-950/40 border-t border-b border-slate-200/40 dark:border-slate-800/40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Standardized Resume Generation Features
            </h2>
            <p className="text-sm sm:text-base text-slate-650 dark:text-slate-400 leading-relaxed">
              No subscription gates. Free exports. Local privacy. Everything you need to scale automated ATS parsers.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featureList.map((feat, index) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group relative rounded-3xl border border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/40 p-6 shadow-md hover:shadow-xl dark:shadow-slate-950/20 backdrop-blur-md hover:scale-102 hover:border-indigo-400/50 dark:hover:border-indigo-900/50 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${feat.color} flex items-center justify-center text-white shadow-lg`}>
                      <Icon className="w-5.5 h-5.5" />
                    </div>
                    <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Landing CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 via-purple-500/5 to-pink-500/5 rounded-3xl -z-10 border border-slate-200/45 dark:border-slate-800/40 backdrop-blur-sm" />
        <div className="space-y-6 max-w-2xl mx-auto p-6 sm:p-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Ready to Build Your Winning Resume?
          </h2>
          <p className="text-sm sm:text-base text-slate-650 dark:text-slate-400">
            Start typing, choose a templates, and check your ATS metrics. Take control of your next career move now.
          </p>
          <div className="pt-4">
            <Link
              href="/builder"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-98 transition-all"
            >
              Get Started for Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
