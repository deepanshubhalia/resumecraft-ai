'use client';

import React, { useEffect, useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import Toolbar from '@/components/Toolbar';
import ResumeForm from '@/components/ResumeForm';
import ResumePreview from '@/components/ResumePreview';
import ATSAnalyzer from '@/components/ATSAnalyzer';
import { 
  FileText, Settings, ShieldCheck, PenTool, 
  Sparkles, Eye, Info 
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function BuilderPage() {
  const { initializeStore, isInitialized } = useResumeStore();
  const [activeMobileTab, setActiveMobileTab] = useState<'edit' | 'preview' | 'ats'>('edit');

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
          <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">Loading your workspace...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex-1 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Page Title & Subtitle */}
        <div className="flex flex-col gap-1.5 md:flex-row md:items-center md:justify-between border-b border-slate-200/50 dark:border-slate-800/40 pb-4 no-print">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <PenTool className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
              Resume Builder Workspace
            </h1>
            <p className="text-xs sm:text-sm text-slate-550 dark:text-slate-400">
              Build and customize your resume layout, and inspect real-time ATS optimization guidelines.
            </p>
          </div>
        </div>

        {/* Global Action Toolbar */}
        <div className="no-print">
          <Toolbar />
        </div>

        {/* Builder Interface */}
        {/* Desktop Split View: Form on Left, Preview/ATS Tabs on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Form Editor panel (Desktop: Left 5 columns) */}
          <div className="lg:col-span-6 space-y-4 no-print hidden lg:block">
            <div className="flex items-center gap-2 px-1">
              <PenTool className="w-4 h-4 text-indigo-500" />
              <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Resume Editor</span>
            </div>
            <ResumeForm />
          </div>

          {/* Preview & ATS tabs panel (Desktop: Right 6 columns) */}
          <div className="lg:col-span-6 space-y-4 hidden lg:block sticky top-24">
            <Tabs defaultValue="preview" className="w-full">
              <div className="flex items-center justify-between no-print mb-2 px-1">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-indigo-500" />
                  <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Live Output & Analysis</span>
                </div>
                <TabsList className="bg-slate-100/60 dark:bg-slate-900/60 p-1 border border-slate-200/30 dark:border-slate-800/30 rounded-xl">
                  <TabsTrigger value="preview" className="font-bold text-xs">
                    Live Preview
                  </TabsTrigger>
                  <TabsTrigger value="ats" className="font-bold text-xs flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    ATS Score
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="preview" className="focus-visible:ring-0 mt-0">
                <ResumePreview />
              </TabsContent>
              <TabsContent value="ats" className="focus-visible:ring-0 mt-0">
                <ATSAnalyzer />
              </TabsContent>
            </Tabs>
          </div>

          {/* Mobile responsive view: Tabs switcher for edit/preview/ats */}
          <div className="block lg:hidden w-full no-print">
            <Tabs value={activeMobileTab} onValueChange={(v) => setActiveMobileTab(v as any)} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-slate-100/60 dark:bg-slate-900/60 p-1 border border-slate-200/30 dark:border-slate-800/30 rounded-xl mb-4">
                <TabsTrigger value="edit" className="font-bold text-xs flex items-center justify-center gap-1">
                  <PenTool className="w-3.5 h-3.5" />
                  Editor
                </TabsTrigger>
                <TabsTrigger value="preview" className="font-bold text-xs flex items-center justify-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  Preview
                </TabsTrigger>
                <TabsTrigger value="ats" className="font-bold text-xs flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  ATS Checker
                </TabsTrigger>
              </TabsList>

              <TabsContent value="edit" className="focus-visible:ring-0 mt-0">
                <ResumeForm />
              </TabsContent>
              
              <TabsContent value="preview" className="focus-visible:ring-0 mt-0">
                <div className="p-1">
                  <ResumePreview />
                </div>
              </TabsContent>
              
              <TabsContent value="ats" className="focus-visible:ring-0 mt-0">
                <ATSAnalyzer />
              </TabsContent>
            </Tabs>
          </div>

          {/* Mobile Print Sheet: Visible only when printing on mobile */}
          <div className="hidden lg:hidden print:block">
            <ResumePreview />
          </div>

        </div>

      </div>
    </div>
  );
}
