import React from 'react';
import { MacWindow } from './MacWindow';
import { DeveloperProfile } from '../types';
import { FileText, Download, ExternalLink, CheckCircle2, Sparkles, Briefcase, GraduationCap } from 'lucide-react';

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
          Download or view complete software engineering credentials and work history.
        </p>
      </div>

      <MacWindow
        title={`${profile.name}_Resume_2026.pdf`}
        path={`~/documents/${profile.handle}_resume.pdf`}
      >
        <div className="space-y-6 text-slate-200">
          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="space-y-1">
              <h3 className="text-2xl font-bold text-white font-sans">{profile.name}</h3>
              <p className="text-xs font-mono text-cyan-400">{profile.title}</p>
              <p className="text-xs font-mono text-slate-400">{profile.email} • {profile.location}</p>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-all shadow-md cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column: Summary & Core Capabilities */}
            <div className="space-y-4">
              <div className="space-y-2">
                <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4" /> Professional Experience Summary
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {profile.bio}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 font-mono text-xs">
                <p className="text-cyan-400 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Career Highlights
                </p>
                <ul className="space-y-2 text-slate-300 text-[11px]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Engineered production Retrieval-Augmented Generation (RAG) system with multi-provider fallbacks.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Built FitPulse AI health system using constrained generation and output validation guardrails.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Developed DevConnect real-time networking platform with Supabase RLS and sub-second messaging.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Key Metrics & Technical Focus */}
            <div className="space-y-4 font-mono text-xs">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <p className="text-cyan-400 font-bold flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" /> Education & Learning Path
                </p>
                <div className="space-y-1.5 text-slate-300 text-[11px]">
                  <p className="font-bold text-white">Self-Taught Software Engineer</p>
                  <p className="text-slate-400">Independent Mastery (&lt;13 Months Intensive Study)</p>
                  <p className="text-[10px] text-cyan-400">Focus: AI Systems Reliability, RAG, Full-Stack Architecture</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <p className="text-cyan-400 font-bold">Primary Tech Stack</p>
                <div className="flex flex-wrap gap-1.5 text-[10px]">
                  {["TypeScript", "JavaScript", "Next.js", "React Native", "Expo", "Node.js", "FastAPI", "PostgreSQL", "Supabase", "Firebase", "Gemini API", "OpenAI API", "Vercel", "Railway"].map((tech) => (
                    <span key={tech} className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </MacWindow>
    </section>
  );
};
