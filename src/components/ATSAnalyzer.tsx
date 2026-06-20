'use client';

import React, { useMemo } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { analyzeATS } from '@/lib/ats';
import { ShieldCheck, AlertCircle, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function ATSAnalyzer() {
  const { resumeData } = useResumeStore();

  const analysis = useMemo(() => {
    return analyzeATS(resumeData);
  }, [resumeData]);

  const { score, missingSections, suggestions, keywordAnalysis } = analysis;

  // Determine color theme based on score
  const scoreColor = useMemo(() => {
    if (score >= 80) return {
      stroke: 'stroke-emerald-500',
      text: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-950/20',
      border: 'border-emerald-200/50 dark:border-emerald-900/30',
      fill: 'fill-emerald-500/10'
    };
    if (score >= 50) return {
      stroke: 'stroke-amber-500',
      text: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-950/20',
      border: 'border-amber-200/50 dark:border-amber-900/30',
      fill: 'fill-amber-500/10'
    };
    return {
      stroke: 'stroke-rose-500',
      text: 'text-rose-600 dark:text-rose-400',
      bg: 'bg-rose-50 dark:bg-rose-950/20',
      border: 'border-rose-200/50 dark:border-rose-900/30',
      fill: 'fill-rose-500/10'
    };
  }, [score]);

  // SVG Circular progress details
  const radius = 50;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="space-y-6">
      
      {/* Score Card */}
      <div className={`p-6 rounded-2xl border ${scoreColor.border} ${scoreColor.bg} flex flex-col sm:flex-row items-center gap-6 backdrop-blur-md`}>
        {/* Circle SVG */}
        <div className="relative w-28 h-28 shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background Track */}
            <circle
              cx="56"
              cy="56"
              r={radius}
              className="stroke-slate-200 dark:stroke-slate-800"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
            {/* Dynamic Progress Track */}
            <circle
              cx="56"
              cy="56"
              r={radius}
              className={`${scoreColor.stroke} transition-all duration-500 ease-out`}
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
          {/* Inner Score Label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
              {score}
            </span>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mt-0.5">
              of 100
            </span>
          </div>
        </div>

        {/* Text Breakdown */}
        <div className="text-center sm:text-left space-y-1.5">
          <h3 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center justify-center sm:justify-start gap-1.5">
            <ShieldCheck className={`w-5.5 h-5.5 ${scoreColor.text}`} />
            ATS Score Assessment
          </h3>
          <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed">
            {score >= 80 
              ? 'Excellent! Your resume is highly optimized for applicant tracking systems and recruiter filters.'
              : score >= 50
              ? 'Good start, but there is room for improvement. Fix the missing items below to increase visibility.'
              : 'Attention needed. Your resume is missing critical sections and keywords that filters look for.'
            }
          </p>
        </div>
      </div>

      {/* Missing Sections */}
      {missingSections.length > 0 && (
        <div className="p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40 space-y-3 backdrop-blur-md">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            <AlertCircle className="w-4.5 h-4.5 text-rose-500 shrink-0" />
            Missing Resume Sections ({missingSections.length})
          </h4>
          <div className="flex flex-wrap gap-2">
            {missingSections.map((sec) => (
              <span key={sec} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/30">
                {sec}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Actionable Suggestions */}
      {suggestions.length > 0 && (
        <div className="p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40 space-y-3 backdrop-blur-md">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            <Sparkles className="w-4.5 h-4.5 text-indigo-500 shrink-0" />
            Improvement Recommendations
          </h4>
          <ul className="space-y-2.5">
            {suggestions.map((sug, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <ArrowRight className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                <span>{sug}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Keyword Analysis */}
      <div className="p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40 space-y-4 backdrop-blur-md">
        <div className="space-y-1.5">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
            Keyword Density Analyzer
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ATS parsers match text against standard industry terms. Add keywords in your profile.
          </p>
        </div>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-slate-700 dark:text-slate-350">Matched Keyword Count</span>
            <span className="text-indigo-600 dark:text-indigo-400">{keywordAnalysis.found.length} items</span>
          </div>
          <Progress value={keywordAnalysis.density} className="h-2.5 bg-slate-100 dark:bg-slate-800" />
        </div>

        {/* Found Keywords */}
        {keywordAnalysis.found.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Keywords Identified ({keywordAnalysis.found.length})</span>
            <div className="flex flex-wrap gap-1">
              {keywordAnalysis.found.map(kw => (
                <span key={kw} className="px-1.5 py-0.5 text-[9px] font-bold rounded bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-100/40 dark:border-emerald-900/20">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Missing Keywords */}
        {keywordAnalysis.missing.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider">Recommended Additions</span>
            <div className="flex flex-wrap gap-1">
              {keywordAnalysis.missing.map(kw => (
                <span key={kw} className="px-1.5 py-0.5 text-[9px] font-semibold rounded bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-350 border border-slate-200/50 dark:border-slate-750">
                  + {kw}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
