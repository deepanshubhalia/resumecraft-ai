'use client';

import React from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail, Sparkles, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-200/40 dark:border-slate-800/40 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 py-12 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        
        {/* Branding and Contact Info */}
        <div className="flex flex-col gap-4 max-w-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-lg dark:text-white">ResumeCraft AI</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Create ATS-friendly professional resumes in minutes. Completely free, secure, and saved locally.
          </p>
          <div className="text-sm text-slate-600 dark:text-slate-350 space-y-1 border-l-2 border-indigo-500/50 pl-3">
            <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-1">
              Contact Developer
            </p>
            <p className="font-semibold text-slate-900 dark:text-slate-200">
              Full Name: <span className="font-medium">Deepanshu Bhalia</span>
            </p>
            <p className="flex items-center gap-1.5">
              <span>Email:</span>
              <a 
                href="mailto:deepanshubhalia1234@gmail.com" 
                className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-350 transition-colors underline underline-offset-4"
              >
                deepanshubhalia1234@gmail.com
              </a>
            </p>
          </div>
        </div>

        {/* Call to Action Button */}
        <div className="flex flex-col items-start md:items-center justify-center gap-3">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/10 hover:shadow-lg hover:shadow-indigo-600/25 active:scale-98 transition-all duration-200"
          >
            Built for Digital Heroes
            <ExternalLink className="w-4 h-4 text-indigo-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Empowering the next generation of builders.
          </p>
        </div>

        {/* Socials & Copyright */}
        <div className="flex flex-col items-start md:items-end gap-4">
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/deepanshubhalia"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 shadow-sm transition-all duration-200"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/deepanshubhalia"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 shadow-sm transition-all duration-200"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 text-left md:text-right">
            &copy; {currentYear} ResumeCraft AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
