import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { TooltipProvider } from '@/components/ui/tooltip';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'ResumeCraft AI | Build ATS-Friendly Resumes in Minutes',
  description:
    'Free professional resume builder with instant ATS scoring, live A4 templates, and offline local storage. Create, preview, and download your resume for free.',
  keywords: [
    'resume builder',
    'ATS friendly resume',
    'free resume maker',
    'curriculum vitae',
    'portfolio builder',
    'Vercel deployable resume',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 font-sans transition-colors duration-300 antialiased">
        <TooltipProvider>
          <Header />
          <main className="flex-grow flex flex-col">{children}</main>
          <Footer />
        </TooltipProvider>
      </body>
    </html>
  );
}
