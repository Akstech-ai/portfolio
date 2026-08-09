import React, { useState } from 'react';
import { Project } from '../types';
import { MacWindow } from './MacWindow';
import { CodeEditor } from './CodeEditor';
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Star,
  GitFork,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Cpu,
  Layers,
  Code2,
  Play,
  Activity,
  Sparkles,
  ShieldCheck,
  Zap,
  Terminal as TerminalIcon
} from 'lucide-react';

interface ProjectDetailPageProps {
  project: Project;
  onBack: () => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ project, onBack }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'challenges' | 'code' | 'simulation'>('overview');

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 max-w-5xl mx-auto space-y-8 animate-fadeIn">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between font-mono text-xs border-b border-slate-200 dark:border-slate-800 pb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold transition-all cursor-pointer shadow-md group"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-400 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Portfolio Overview</span>
        </button>

        <div className="flex items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 font-bold transition-all"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Repository</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-all shadow-sm"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Application</span>
            </a>
          )}
        </div>
      </div>

      {/* Main macOS Window Frame for Detailed Project */}
      <MacWindow
        title={`${project.title} — Detailed Engineering Specification`}
        path={project.macPath}
      >
        <div className="space-y-8 p-2 sm:p-4 text-slate-900 dark:text-slate-100">
          {/* Header Banner */}
          <div className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-extrabold uppercase bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                  {project.category}
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {project.title}
                </h1>
              </div>

              {/* Links & Badges */}
              <div className="flex items-center gap-3 font-mono text-xs">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 bg-slate-800 text-cyan-400 font-bold px-3 py-1.5 rounded-xl border border-slate-700 hover:bg-slate-700"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub Repo</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 bg-cyan-600 text-white font-bold px-3 py-1.5 rounded-xl hover:bg-cyan-500 shadow-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live App</span>
                  </a>
                )}
              </div>
            </div>

            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              {project.longDescription}
            </p>

            {/* Performance Stats Metrics Row */}
            {project.stats && project.stats.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
                {project.stats.map((stat, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">{stat.label}</p>
                    <p className="text-lg font-extrabold text-cyan-600 dark:text-cyan-400 font-mono">{stat.value}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section 1: The Problem Solved */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 font-mono text-xs font-bold border border-amber-500/20">
              <Lightbulb className="w-4 h-4" />
              <span>Problem Statement & Core Objective</span>
            </div>
            <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/5 via-slate-100 dark:via-slate-900 to-slate-100 dark:to-slate-900 border border-amber-500/30 space-y-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>The Problem It Solves</span>
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {project.problemSolved}
              </p>
            </div>
          </div>

          {/* Section 2: Technologies Used */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
              <Cpu className="w-4 h-4" />
              <span>Technology Stack & Architecture</span>
            </div>
            
            <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex flex-wrap gap-2">
                {project.technologiesUsed?.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-cyan-300 border border-slate-300 dark:border-slate-700 font-mono text-xs font-bold"
                  >
                    ⚡ {tech}
                  </span>
                ))}
              </div>

              {project.architectureOverview && (
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-xs font-mono space-y-1">
                  <span className="text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">Architectural Overview:</span>
                  <p className="text-slate-700 dark:text-slate-300 font-sans">{project.architectureOverview}</p>
                </div>
              )}
            </div>
          </div>

          {/* Section 3: Technical Challenges Encountered & How Overcome */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 font-mono text-xs font-bold border border-purple-500/20">
              <Zap className="w-4 h-4" />
              <span>Challenges Encountered & Solutions Applied</span>
            </div>

            <div className="space-y-4">
              {project.challenges && project.challenges.length > 0 ? (
                project.challenges.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-xl bg-rose-500/10 text-rose-500 border border-rose-500/20 shrink-0 mt-0.5">
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs font-mono text-rose-500 dark:text-rose-400 font-bold uppercase tracking-wider">
                          Challenge #{idx + 1}
                        </span>
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {item.challenge}
                        </p>
                      </div>
                    </div>

                    <div className="pl-11 border-l-2 border-emerald-500/50 space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Engineering Solution & How Overcome:</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500 font-mono italic">No specific challenges logged for this project.</p>
              )}
            </div>
          </div>

          {/* Section 4: Visual Screenshot & Code Implementation */}
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-mono flex items-center gap-2">
              <Code2 className="w-5 h-5 text-cyan-400" />
              <span>Core Module Source Code & Screenshot</span>
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Screenshot Frame */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-bold">System UI Snapshot:</span>
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 aspect-video shadow-md">
                  <img
                    src={project.screenshotUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Code Snippet */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-bold">Key Code File:</span>
                <CodeEditor
                  filename={project.codeSnippet.filename}
                  language={project.codeSnippet.language}
                  code={project.codeSnippet.code}
                />
              </div>
            </div>
          </div>

          {/* Bottom Back Button */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-all cursor-pointer shadow-md font-mono text-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Projects Overview</span>
            </button>
            <span className="text-xs font-mono text-slate-500">ID: {project.id}</span>
          </div>
        </div>
      </MacWindow>
    </div>
  );
};
