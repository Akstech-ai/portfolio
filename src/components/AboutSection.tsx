import React from 'react';
import { MacWindow } from './MacWindow';
import { DeveloperProfile } from '../types';
import { User, Sparkles, CheckCircle2, Shield, Award, Terminal } from 'lucide-react';

interface AboutSectionProps {
  profile: DeveloperProfile;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  return (
    <section id="about" className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-mono text-xs border border-cyan-500/20">
          <User className="w-3.5 h-3.5" />
          <span>Engineering Profile & Philosophy</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          About {profile.name}
        </h2>
        <p className="text-sm text-slate-400 font-mono">
          {profile.title} • {profile.secondaryTitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: macOS Window with Profile Details */}
        <div className="lg:col-span-7">
          <MacWindow
            title="about_me.md"
            path={`~/profile/${profile.handle}/about_me.md`}
          >
            <div className="space-y-5 text-slate-200">
              <div className="flex items-center gap-4 pb-4 border-b border-slate-800">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-2xl object-cover border border-cyan-500/40 shadow-lg"
                />
                <div>
                  <h3 className="text-xl font-bold text-white font-sans">{profile.name}</h3>
                  <p className="text-xs font-mono text-cyan-400">{profile.title}</p>
                  <p className="text-[11px] font-mono text-slate-400">{profile.location}</p>
                </div>
              </div>

              <div className="space-y-3 font-sans text-sm text-slate-300 leading-relaxed">
                <p>{profile.aboutMe}</p>
              </div>

              {/* Engineering Philosophy Box */}
              <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 space-y-2 font-mono text-xs">
                <p className="text-cyan-400 font-bold flex items-center gap-2">
                  <Shield className="w-4 h-4 text-cyan-400" />
                  <span>Engineering Philosophy:</span>
                </p>
                <p className="text-slate-300 font-sans italic text-sm leading-relaxed">
                  "{profile.engineeringPhilosophy}"
                </p>
              </div>

              {/* Core Strengths */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <p className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
                  Key Technical Pillars:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>React Native & Expo EAS Build</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Full-Stack Web (React 19 & Next.js)</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Supabase PostgreSQL + RLS Security</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>AI / LLM Integration & Pipelines</span>
                  </div>
                </div>
              </div>
            </div>
          </MacWindow>
        </div>

        {/* Right: Quick Highlights Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5 font-mono text-xs">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Developer Highlights</span>
            </h3>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-slate-400 text-[10px]">SELF-TAUGHT DEVELOPER</p>
                <p className="text-slate-200 font-sans font-medium text-xs">
                  Independent study across React Native, full-stack web, and AI systems via documentation, open-source, and production shipping.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-slate-400 text-[10px]">END-TO-END SHIPPER</p>
                <p className="text-slate-200 font-sans font-medium text-xs">
                  Proficient across UI, backend, auth, real-time events, subscription paywalls, crash telemetry, and automated CI/CD.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 space-y-1">
                <p className="font-bold flex items-center gap-1 text-xs">
                  <Award className="w-4 h-4 text-emerald-400" /> Current Status
                </p>
                <p className="text-[11px] font-sans text-slate-300">
                  {profile.status}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
