import React, { useState } from 'react';
import { Project } from '../types';
import { ProjectCard } from './ProjectCard';
import { MacWindow } from './MacWindow';
import { CodeEditor } from './CodeEditor';
import { Search, FolderGit2, Github, Star, GitFork } from 'lucide-react';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject?: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects, onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalProject, setModalProject] = useState<Project | null>(null);

  const categories = ['All', 'AI Systems', 'AI Health', 'Full Stack'];

  const filteredProjects = projects.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-mono text-xs border border-cyan-500/20">
          <FolderGit2 className="w-3.5 h-3.5" />
          <span>Project Engineering Showcase</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Featured Software & Open Source Systems
        </h2>
        <p className="text-sm text-slate-400 font-mono">
          Interactive macOS windows with live code previews, screenshots, and simulated action demos.
        </p>
      </div>

      {/* Category Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 font-mono text-xs">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-slate-900 border border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-cyan-600 text-white font-bold shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stack, title, tags..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-500 outline-none focus:border-cyan-500 font-mono text-xs transition-all"
          />
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 font-mono text-xs">
          No projects matched your filter query "{searchQuery}".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenModal={(p) => {
                if (onSelectProject) {
                  onSelectProject(p);
                } else {
                  setModalProject(p);
                }
              }}
            />
          ))}
        </div>
      )}

      {/* Modal Dialog for Detailed View */}
      {modalProject && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="max-w-3xl w-full my-auto">
            <MacWindow
              title={`${modalProject.title} — Detailed Inspection`}
              path={modalProject.macPath}
              onClose={() => setModalProject(null)}
            >
              <div className="space-y-5 text-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-xl font-extrabold text-white font-sans">{modalProject.title}</h3>
                    <p className="text-xs font-mono text-cyan-400">{modalProject.category}</p>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="flex items-center gap-1 text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {modalProject.stars} Stars
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <GitFork className="w-3.5 h-3.5" /> {modalProject.forks} Forks
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {modalProject.longDescription}
                </p>

                {/* Screenshot */}
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 max-h-64">
                  <img
                    src={modalProject.screenshotUrl}
                    alt={modalProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Code Snippet */}
                <div className="space-y-2">
                  <p className="text-xs font-mono text-cyan-400 font-bold">Core Implementation File:</p>
                  <CodeEditor
                    filename={modalProject.codeSnippet.filename}
                    language={modalProject.codeSnippet.language}
                    code={modalProject.codeSnippet.code}
                  />
                </div>

                {/* Footer Links */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-800 font-mono text-xs">
                  <a
                    href={modalProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Repository</span>
                  </a>

                  <button
                    onClick={() => setModalProject(null)}
                    className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-all cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            </MacWindow>
          </div>
        </div>
      )}
    </section>
  );
};
