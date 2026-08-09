import React, { useState } from 'react';
import { Project } from '../types';
import { MacWindow } from './MacWindow';
import { CodeEditor } from './CodeEditor';
import { Github, ExternalLink, Star, GitFork, Image, Code, Play, Activity, Sparkles } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onOpenModal: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenModal }) => {
  const [activeTab, setActiveTab] = useState<'screenshot' | 'gif' | 'code'>('screenshot');

  const tabs = [
    { id: 'screenshot', label: 'Screenshot', icon: <Image className="w-3.5 h-3.5" /> },
    { id: 'gif', label: 'Key Highlights', icon: <Sparkles className="w-3.5 h-3.5 text-amber-400" /> },
    { id: 'code', label: 'Code Snippet', icon: <Code className="w-3.5 h-3.5 text-cyan-400" /> },
  ];

  return (
    <div className="h-full flex flex-col">
      <MacWindow
        title={project.title}
        path={project.macPath}
        showTabs={true}
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={(id) => setActiveTab(id as 'screenshot' | 'gif' | 'code')}
        className="h-full flex flex-col"
        headerRight={
          <div className="flex items-center gap-2 text-xs font-mono">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-slate-300 hover:text-cyan-400"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-cyan-400 hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        }
      >
        <div className="space-y-4">
          {/* Main Content Area based on Tab */}
          {activeTab === 'screenshot' && (
            <div className="relative group rounded-xl overflow-hidden border border-slate-800/80 bg-slate-950 aspect-video">
              <img
                src={project.screenshotUrl}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90 group-hover:opacity-85 transition-opacity flex flex-col justify-end p-4">
                <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-cyan-400 px-2 py-0.5 bg-cyan-950/90 border border-cyan-800 rounded w-fit mb-1">
                  {project.category}
                </span>
                <h3 className="text-lg font-bold text-white font-sans">{project.title}</h3>
                <p className="text-xs text-slate-300 line-clamp-2">{project.description}</p>
              </div>
            </div>
          )}

          {activeTab === 'gif' && (
            <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 p-4 aspect-video flex flex-col justify-between font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400 text-[11px] pb-2 border-b border-slate-800">
                <span className="flex items-center gap-1.5 text-amber-400">
                  <Sparkles className="w-3.5 h-3.5" /> Core System Capabilities
                </span>
                <span className="text-cyan-400 font-bold">{project.category}</span>
              </div>

              <div className="my-auto space-y-1.5 overflow-y-auto max-h-36 pr-1">
                {project.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                    <span className="text-slate-200">{item}</span>
                  </div>
                ))}
              </div>

              <div className="text-[10px] text-slate-500 flex justify-between pt-2 border-t border-slate-800">
                <span>Production Feature Spec</span>
                <span className="text-emerald-400">● Live Architecture</span>
              </div>
            </div>
          )}

          {activeTab === 'code' && (
            <CodeEditor
              filename={project.codeSnippet.filename}
              language={project.codeSnippet.language}
              code={project.codeSnippet.code}
            />
          )}

          {/* Description & Metrics */}
          <div className="space-y-3 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-cyan-300 border border-slate-200 dark:border-slate-700 text-[10px] font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Performance Metrics Badges */}
            {project.stats && (
              <div className="grid grid-cols-3 gap-2 p-2 rounded-lg bg-slate-100/60 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-[11px] font-mono">
                {project.stats.map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <p className="text-cyan-600 dark:text-cyan-400 font-bold">{stat.value}</p>
                    <p className="text-[9px] text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800 font-mono text-xs">
              <button
                onClick={() => onOpenModal(project)}
                className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[11px] transition-colors cursor-pointer shadow-sm"
              >
                Full Details
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-cyan-500 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Repo</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </MacWindow>
    </div>
  );
};
