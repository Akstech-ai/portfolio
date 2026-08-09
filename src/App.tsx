import React, { useState } from 'react';
import { developerProfile } from './data/hero';
import { projectsData } from './data/projects';
import { Project } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { SkillsSection } from './components/SkillsSection';
import { ResumeSection } from './components/ResumeSection';
import { ContactForm } from './components/ContactForm';
import { LoadingScreen } from './components/LoadingScreen';
import { Footer } from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleOpenContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenResume = () => {
    const resumeEl = document.getElementById('resume');
    if (resumeEl) {
      resumeEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isLoading) {
    return (
      <LoadingScreen
        developerName={developerProfile.name}
        onComplete={() => setIsLoading(false)}
      />
    );
  }

  // Render Full Detailed Page if a project is selected
  if (selectedProject) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
        <ProjectDetailPage
          project={selectedProject}
          onBack={() => setSelectedProject(null)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Background Decorative Grid & Flares */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/15 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-purple-500/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 left-1/3 w-[500px] h-[500px] bg-emerald-500/15 rounded-full blur-[140px]" />
        
        {/* Fine Tech Grid overlay */}
        <div 
          className="absolute inset-0 opacity-[0.07]" 
          style={{
            backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
            backgroundSize: `24px 24px`
          }}
        />
      </div>

      <div className="relative z-10 space-y-12">
        {/* Header Navigation */}
        <Navbar profile={developerProfile} />

        {/* Hero Section */}
        <Hero
          profile={developerProfile}
          onOpenContact={handleOpenContact}
          onOpenResume={handleOpenResume}
        />

        {/* About Section */}
        <AboutSection profile={developerProfile} />

        {/* Projects Showcase */}
        <ProjectsSection
          projects={projectsData}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* Technical Skills Matrix */}
        <SkillsSection />

        {/* Resume Section */}
        <ResumeSection profile={developerProfile} />

        {/* Direct Contact Form */}
        <ContactForm profile={developerProfile} />

        {/* Footer */}
        <Footer profile={developerProfile} />
      </div>
    </div>
  );
}
