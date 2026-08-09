import React, { useState, useEffect } from 'react';
import { Github, FolderGit2, Mail, Code, User, FileText } from 'lucide-react';
import { DeveloperProfile } from '../types';

interface NavbarProps {
  profile: DeveloperProfile;
}

export const Navbar: React.FC<NavbarProps> = ({ profile }) => {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = ['hero', 'about', 'projects', 'skills', 'resume', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const navItems = [
    { id: 'about', label: 'About', icon: <User className="w-3.5 h-3.5" /> },
    { id: 'projects', label: 'Projects', icon: <FolderGit2 className="w-3.5 h-3.5" /> },
    { id: 'skills', label: 'Skills', icon: <Code className="w-3.5 h-3.5" /> },
    { id: 'resume', label: 'Resume', icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'contact', label: 'Contact', icon: <Mail className="w-3.5 h-3.5" /> },
  ];

  return (
    <header className="fixed top-3 inset-x-0 z-40 px-4 sm:px-6 max-w-6xl mx-auto pointer-events-none">
      <div 
        className={`pointer-events-auto transition-all duration-300 rounded-2xl border flex items-center justify-between px-4 py-2.5 shadow-xl backdrop-blur-xl ${
          scrolled
            ? 'bg-slate-950/90 border-slate-800/90 shadow-cyan-950/20'
            : 'bg-slate-950/80 border-slate-800/70'
        }`}
      >
        {/* Brand / Profile */}
        <button
          onClick={() => scrollToSection('hero')}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <div className="relative">
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full object-cover border border-cyan-500/40 group-hover:border-cyan-400 transition-colors shadow-sm"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-950" />
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-bold font-mono text-slate-100 group-hover:text-cyan-400 transition-colors">
              {profile.name}
            </p>
            <p className="text-[10px] text-slate-400 font-mono">
              {profile.handle}
            </p>
          </div>
        </button>

        {/* Center Nav Items */}
        <nav className="flex items-center gap-1 sm:gap-1.5 font-mono text-xs">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-400 font-bold border border-cyan-500/30 shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <span className={isActive ? 'text-cyan-400' : 'text-slate-400'}>
                  {item.icon}
                </span>
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right GitHub Action */}
        <div className="flex items-center gap-2">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-cyan-950 text-cyan-300 font-mono text-xs border border-cyan-800 hover:bg-cyan-900 transition-all cursor-pointer shadow-sm"
          >
            <Github className="w-3.5 h-3.5" />
            <span className="hidden md:inline">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
};
