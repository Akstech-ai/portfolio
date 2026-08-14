import React from 'react';
import { MacWindow } from './MacWindow';
import { DeveloperProfile } from '../types';
import { 
  FileText, 
  Download, 
  ExternalLink, 
  CheckCircle2, 
  Sparkles, 
  Briefcase, 
  GraduationCap, 
  Smartphone, 
  Globe, 
  Server, 
  Bot, 
  ShieldCheck, 
  Activity, 
  Terminal,
  Github
} from 'lucide-react';

interface ResumeSectionProps {
  profile: DeveloperProfile;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({ profile }) => {
  return (
    <section id="resume" className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-mono text-xs border border-cyan-500/20">
          <FileText className="w-3.5 h-3.5" />
          <span>Curriculum Vitae</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Professional Resume
        </h2>
        <p className="text-sm text-slate-400 font-mono">
          Interactive resume representation mirroring production credentials and work history.
        </p>
      </div>

      <MacWindow
        title={`Aryan_Singh_Resume.pdf`}
        path={`~/documents/aryan_singh_resume.pdf`}
      >
        <div className="space-y-8 text-slate-200">
          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="space-y-1.5">
              <div className="flex items-center gap-3">
                <h3 className="text-2xl sm:text-3xl font-bold text-white font-sans">{profile.name}</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono border border-emerald-500/20 font-medium">
                  {profile.status}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-mono text-cyan-400 font-semibold">
                {profile.title} • Self-Taught
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-400 pt-1">
                <span>{profile.email}</span>
                <span>•</span>
                <span>{profile.location}</span>
                <span>•</span>
                <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-cyan-400 flex items-center gap-1">
                  <Github className="w-3 h-3" /> github.com/Aryan-dev017
                </a>
                <span>•</span>
                <a href="https://devconnect-2.vercel.app" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" /> devconnect-2.vercel.app
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs shrink-0">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-all shadow-md cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>View / Download Resume</span>
              </a>
            </div>
          </div>

          {/* Section 1: Professional Summary */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
              <Briefcase className="w-4 h-4" /> Professional Summary
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans bg-slate-900/50 p-4 rounded-xl border border-slate-800/80">
              {profile.professionalSummary}
            </p>
          </div>

          {/* Section 2: Technical Skills Grid */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
              <Terminal className="w-4 h-4" /> Technical Skills
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
                  <Smartphone className="w-3.5 h-3.5 text-cyan-400" /> Mobile
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  React Native, Expo, EAS Build, TypeScript
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
                  <Globe className="w-3.5 h-3.5 text-cyan-400" /> Web
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  React 19, Next.js 14, Vite, Tailwind CSS, shadcn/ui
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
                  <Server className="w-3.5 h-3.5 text-cyan-400" /> Backend
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Node.js, Express, Supabase (PostgreSQL + RLS), Firebase
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
                  <Bot className="w-3.5 h-3.5 text-cyan-400" /> AI / LLM
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Gemini API, OpenAI API, LLM pipelines, MCP integrations
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Auth & Payments
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Supabase Auth, Firebase Auth, RevenueCat, Google Play Billing
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
                  <Activity className="w-3.5 h-3.5 text-cyan-400" /> Monitoring
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Sentry, PostHog, Vercel Analytics
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> DevOps
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Vercel, EAS Build, GitHub Actions, CI/CD
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" /> Languages
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  TypeScript, JavaScript (ES2022+), SQL
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Projects */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
              <Briefcase className="w-4 h-4" /> Featured Projects
            </h4>

            <div className="space-y-4">
              {/* Project 1: Zora */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">Zora — React Native Focus & Productivity App</span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400">
                    React Native · Expo · TypeScript · Supabase · RevenueCat · Sentry
                  </span>
                </div>
                <ul className="space-y-1.5 text-[11px] text-slate-300 pt-1 font-sans">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Built a gamified mobile productivity platform with Pomodoro sessions, task management, habit tracking, and real-time analytics.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Integrated RevenueCat paywall with premium subscription gating, Google Play Billing, and Sentry crash monitoring.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Architected Supabase PostgreSQL backend with Row Level Security (RLS) and Supabase Auth for per-user data isolation.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Deployed via Expo EAS Build pipeline to Android; structured for App Store submission.</span>
                  </li>
                </ul>
                <div className="pt-1 font-mono text-[11px]">
                  <a href="https://github.com/Aryan-dev017/Zora-focus" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                    github.com/Aryan-dev017/Zora-focus
                  </a>
                </div>
              </div>

              {/* Project 2: DevConnect */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">DevConnect — Developer Social Platform</span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400">
                    React 19 · TypeScript · Supabase Realtime · Gemini API · Vite · Tailwind CSS
                  </span>
                </div>
                <ul className="space-y-1.5 text-[11px] text-slate-300 pt-1 font-sans">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Engineered a full-stack social platform with real-time messaging (Supabase Realtime), developer peer search by tech stack, and a connection system.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Integrated Gemini AI for AI-assisted profile generation and smart developer recommendations.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Implemented PostgreSQL schema with RLS policies, edge functions, and live presence indicators.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Deployed to Vercel with CI/CD pipeline; live demo available.</span>
                  </li>
                </ul>
                <div className="flex items-center gap-3 pt-1 font-mono text-[11px]">
                  <a href="https://github.com/Aryan-dev017/devconnect--2-" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                    github.com/Aryan-dev017/devconnect--2-
                  </a>
                  <span>·</span>
                  <a href="https://devconnect-2.vercel.app" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                    devconnect-2.vercel.app
                  </a>
                </div>
              </div>

              {/* Project 3: Fit-Pulse */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">Fit-Pulse — AI-Powered Personal Fitness Coach</span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400">
                    Next.js · TypeScript · Firebase · Gemini API · shadcn/ui · Vercel
                  </span>
                </div>
                <ul className="space-y-1.5 text-[11px] text-slate-300 pt-1 font-sans">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Shipped an AI fitness coach with dynamic calorie tracking, 7-day workout planner, and proprietary muscle fatigue scoring system.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Integrated Gemini API for personalised meal plan generation based on user biometrics and fitness goals.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Built on Firebase Auth + Firestore with Next.js server components and Vercel Analytics instrumentation.</span>
                  </li>
                </ul>
                <div className="flex items-center gap-3 pt-1 font-mono text-[11px]">
                  <a href="https://github.com/Aryan-dev017/studio" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                    github.com/Aryan-dev017/studio
                  </a>
                  <span>·</span>
                  <a href="https://studio-five-pink-78.vercel.app" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                    studio-five-pink-78.vercel.app
                  </a>
                </div>
              </div>

              {/* Project 4: Modern-Writer */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">Modern-Writer — Worldbuilding OS for Fiction Writers</span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400">
                    Next.js · TypeScript · Supabase RLS · PostHog · Tailwind CSS
                  </span>
                </div>
                <ul className="space-y-1.5 text-[11px] text-slate-300 pt-1 font-sans">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Built a creative platform with character relationship graphs, lore archives, and scene timeline management.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Implemented Supabase Auth with RLS-based data isolation per user; PostHog for feature-level analytics.</span>
                  </li>
                </ul>
                <div className="flex items-center gap-3 pt-1 font-mono text-[11px]">
                  <a href="https://github.com/Aryan-dev017/Modern-writer" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                    github.com/Aryan-dev017/Modern-writer
                  </a>
                  <span>·</span>
                  <a href="https://modern-writer.vercel.app" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                    modern-writer.vercel.app
                  </a>
                </div>
              </div>

              {/* Project 5: Sahay */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">Sahay — AI Strategy & Analysis Engine</span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400">
                    React Native · Expo · TypeScript · Supabase · LLM Pipelines · Sentry · PostHog
                  </span>
                </div>
                <ul className="space-y-1.5 text-[11px] text-slate-300 pt-1 font-sans">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Built a mobile AI engine aggregating multi-source data pipelines with LLM reasoning for real-time actionable insights.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Integrated PostHog behavioural analytics and Sentry error tracking for production observability.</span>
                  </li>
                </ul>
                <div className="pt-1 font-mono text-[11px]">
                  <a href="https://github.com/Aryan-dev017/sahay" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                    github.com/Aryan-dev017/sahay
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Education & Additional Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Education */}
            <div className="space-y-3 font-mono text-xs">
              <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                <GraduationCap className="w-4 h-4" /> Education
              </h4>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-white">Self-Taught Developer</p>
                    <span className="text-cyan-400 text-[10px]">2022 – Present</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed font-sans">
                    Independent study — React Native, full-stack web, AI/LLM integration, and system design via documentation, open-source projects, and production shipping.
                  </p>
                </div>

                <div className="border-t border-slate-800 pt-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-white">Secondary Education (Grade 12)</p>
                    <span className="text-slate-400 text-[10px]">2025 – 2026</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="space-y-3 font-mono text-xs">
              <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" /> Additional Information
              </h4>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-[11px]">
                <div>
                  <p className="text-slate-400 font-bold">Availability:</p>
                  <p className="text-emerald-400 font-semibold mt-0.5">Immediate — remote preferred</p>
                </div>
                <div className="border-t border-slate-800 pt-2.5">
                  <p className="text-slate-400 font-bold">Interests:</p>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {["AI Systems", "Product Engineering", "Developer Tooling", "Indie SaaS"].map((interest) => (
                      <span key={interest} className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="border-t border-slate-800 pt-2.5">
                  <p className="text-slate-400 font-bold">Target Roles:</p>
                  <p className="text-slate-300 mt-0.5">Full-Stack Developer, React Native Developer, Junior Engineer / Remote Intern</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MacWindow>
    </section>
  );
};
