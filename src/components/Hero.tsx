import React from 'react';
import { MacWindow } from './MacWindow';
import { CodeEditor } from './CodeEditor';
import { DeveloperProfile } from '../types';
import { Github, Linkedin, Mail, ArrowRight, Sparkles, MapPin, CheckCircle, FileText } from 'lucide-react';

interface HeroProps {
  profile: DeveloperProfile;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, onOpenContact, onOpenResume }) => {
  const heroCodeSnippet = `// ${profile.name} — Technical Overview
const developer = {
  name: "${profile.name}",
  role: "${profile.title}",
  tagline: "${profile.secondaryTitle}",
  stack: ["React Native", "Expo", "React 19", "Next.js", "Supabase", "TypeScript"],
  architecture: "End-to-End Production Apps (Mobile & Web)",
  status: "${profile.status}",
  getAvailability: () => true
};`;

  return (
    <section id="hero" className="pt-24 sm:pt-28 pb-8 px-4 sm:px-6 max-w-6xl mx-auto space-y-8">
      {/* Top Banner Tag */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-xs shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-cyan-500 animate-pulse" />
          <span>macOS Sequoia Developer Studio</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span className="text-slate-400">v2.5.0</span>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
          <MapPin className="w-3.5 h-3.5 text-rose-500" />
          <span>{profile.location}</span>
        </div>
      </div>

      {/* Main Grid: Info + macOS Code Window */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Bio & Intro */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
          <div className="flex items-center gap-4 sm:gap-5">
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              referrerPolicy="no-referrer"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-cyan-500/50 shadow-xl shadow-cyan-950/50 shrink-0 ring-2 ring-cyan-500/20"
            />
            <div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
                {profile.name} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400">
                  {profile.title}
                </span>
              </h1>
            </div>
          </div>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              {profile.bio}
            </p>
          </div>

          {/* Quick Info Bar */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 font-mono">
            <div>
              <p className="text-sm sm:text-base font-black text-cyan-400">Self-Taught</p>
              <p className="text-[11px] text-slate-400">Independent Shipper</p>
            </div>
            <div>
              <p className="text-sm sm:text-base font-black text-purple-400">Full-Stack</p>
              <p className="text-[11px] text-slate-400">Mobile & Web Apps</p>
            </div>
            <div>
              <p className="text-sm sm:text-base font-black text-emerald-400">Remote</p>
              <p className="text-[11px] text-slate-400">Open to Roles</p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 font-mono">
            <button
              onClick={onOpenContact}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-cyan-600/25 transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenResume}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs sm:text-sm border border-slate-700 transition-all cursor-pointer shadow-md"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>View Resume</span>
            </button>

            {/* Social Icons */}
            <div className="flex items-center gap-1.5 pl-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: macOS Code Window Showcase */}
        <div className="lg:col-span-5">
          <MacWindow
            title="developer.ts"
            path={`~/developer/${profile.handle}/developer.ts`}
            className="shadow-2xl ring-1 ring-slate-800"
          >
            <CodeEditor
              filename="developer.ts"
              language="typescript"
              code={heroCodeSnippet}
              autoType={true}
              typingSpeed={20}
            />
            
            {/* Status Footer inside Window */}
            <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle className="w-3.5 h-3.5" /> TypeScript 5.8 Engine
              </span>
              <span className="text-cyan-400 font-semibold">{profile.status}</span>
            </div>
          </MacWindow>
        </div>
      </div>
    </section>
  );
};
