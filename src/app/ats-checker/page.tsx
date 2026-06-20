'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useResumeStore } from '@/store/useResumeStore';
import ATSAnalyzer from '@/components/ATSAnalyzer';
import { 
  ShieldCheck, ArrowLeft, ArrowRight, Sparkles, 
  Settings, PenTool, CheckCircle2 
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ATSCheckerPage() {
  const { resumeData, initializeStore, isInitialized, loadSampleData } = useResumeStore();

  useEffect(() => {
    initializeStore();
  }, [initializeStore]);

  if (!isInitialized) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-600/10 dark:bg-indigo-400/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 animate-spin">
            <Sparkles className="w-6 h-6" />
          </div>
          <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">Loading optimizer...</span>
        </div>
      </div>
    );
  }

  // Check if resume contains any data
  const hasContactInfo = Object.values(resumeData.personalInfo).some(val => val !== '');
  const hasContent = hasContactInfo || resumeData.summary || resumeData.skills.length > 0 || resumeData.experience.length > 0;

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Background glow filters */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Navigation back link */}
        <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/40 pb-4">
          <Link
            href="/builder"
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-550 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Workspace
          </Link>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            ATS Optimizer Audit
          </div>
        </div>

        {/* Header Block */}
        <div className="space-y-2 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white flex flex-col sm:flex-row items-center gap-2">
            ATS Score Checker
          </h1>
          <p className="text-sm text-slate-550 dark:text-slate-400 leading-relaxed max-w-2xl">
            Our automated scanner parses your resume fields against corporate recruitment filters, grading sections and recommending strategic additions to raise your hireability.
          </p>
        </div>

        {/* Dashboard Content */}
        {!hasContent ? (
          /* Empty State */
          <div className="p-8 sm:p-12 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40 text-center space-y-6 backdrop-blur-md max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-slate-150/40 dark:bg-slate-800/30 flex items-center justify-center text-slate-400 mx-auto">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">No Resume Data Found</h3>
              <p className="text-sm text-slate-550 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                We need some profile data to run the ATS optimizer. Start editing your details or import our mock technical engineer data.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Button
                onClick={loadSampleData}
                variant="outline"
                className="flex items-center justify-center gap-1.5 py-4 border-indigo-200 dark:border-indigo-900 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 font-bold"
              >
                <Sparkles className="w-4.5 h-4.5" />
                Load Sample Data
              </Button>
              <Link
                href="/builder"
                className="flex items-center justify-center gap-1.5 py-2.5 px-5 rounded-xl font-bold bg-indigo-650 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white shadow-md active:scale-98 transition-all"
              >
                <PenTool className="w-4.5 h-4.5" />
                Go to Editor
              </Link>
            </div>
          </div>
        ) : (
          /* Scoring dashboard */
          <div className="grid grid-cols-1 gap-8">
            <ATSAnalyzer />
            
            <div className="flex justify-between items-center pt-4">
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500" />
                Scans are updated instantly as you edit
              </div>
              <Link
                href="/builder"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-indigo-650 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500 shadow-md active:scale-98 transition-all"
              >
                Improve Resume in Builder
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
