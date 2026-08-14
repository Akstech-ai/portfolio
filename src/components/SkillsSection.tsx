import React, { useState } from 'react';
import { skillsData } from '../data/skills';
import { Skill } from '../types';
import { MacWindow } from './MacWindow';
import { CodeEditor } from './CodeEditor';
import { 
  Code, 
  Cpu, 
  Server, 
  Terminal, 
  Sparkles, 
  Smartphone, 
  Globe, 
  Bot, 
  ShieldCheck, 
  Activity,
  Layers
} from 'lucide-react';

export const SkillsSection: React.FC = () => {
  // Group skills by category
  const categories = Array.from(new Set(skillsData.map((s) => s.category)));

  const [selectedSkill, setSelectedSkill] = useState<Skill>(skillsData[0]);

  const getIconForCategory = (category: string) => {
    if (category.includes('Mobile')) return <Smartphone className="w-4 h-4 text-cyan-400" />;
    if (category.includes('Web')) return <Globe className="w-4 h-4 text-purple-400" />;
    if (category.includes('Backend')) return <Server className="w-4 h-4 text-emerald-400" />;
    if (category.includes('AI')) return <Bot className="w-4 h-4 text-amber-400" />;
    if (category.includes('Auth')) return <ShieldCheck className="w-4 h-4 text-blue-400" />;
    if (category.includes('DevOps') || category.includes('Monitoring')) return <Activity className="w-4 h-4 text-rose-400" />;
    if (category.includes('Languages')) return <Terminal className="w-4 h-4 text-cyan-300" />;
    return <Layers className="w-4 h-4 text-cyan-400" />;
  };

  const getCodeSample = (skillName: string) => {
    return `// ${skillName} Implementation Context
export function executeCoreWorkflow() {
  console.log("Executing production module: ${skillName}");
  return { status: "active", latency: "2ms" };
}`;
  };

  return (
    <section id="skills" className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 font-mono text-xs border border-purple-500/20">
          <Code className="w-3.5 h-3.5" />
          <span>Technical Stack & Skills Matrix</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Core Skills & Tech Stack
        </h2>
        <p className="text-sm text-slate-400 font-mono">
          Skills grouped by category. Click any skill item to inspect its module context.
        </p>
      </div>

      {/* Grid: Skill Categories + Live Code Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Skill Categories Cards */}
        <div className="lg:col-span-7 space-y-6">
          {categories.map((category) => {
            const categorySkills = skillsData.filter((s) => s.category === category);
            return (
              <div
                key={category}
                className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-sm"
              >
                <div className="flex items-center gap-2 font-mono text-sm font-bold text-white pb-2 border-b border-slate-800">
                  {getIconForCategory(category)}
                  <span>{category}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => {
                    const isSelected = selectedSkill.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        onClick={() => setSelectedSkill(skill)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md ring-1 ring-cyan-500/50'
                            : 'bg-slate-950 border-slate-800 hover:border-cyan-500/50 text-slate-200 hover:text-white'
                        }`}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Code Snippet Inspector */}
        <div className="lg:col-span-5 sticky top-20">
          <MacWindow
            title={`inspect_${selectedSkill.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}.ts`}
            path={`~/skills/${selectedSkill.category.toLowerCase().replace(/[^a-z0-9]/g, '_')}/${selectedSkill.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}.ts`}
          >
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-1">
                <p className="text-cyan-400 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> {selectedSkill.name}
                </p>
                <p className="text-slate-400 text-[11px]">
                  Category: <span className="text-slate-200">{selectedSkill.category}</span>
                </p>
              </div>

              <CodeEditor
                filename="skill_module.ts"
                language="typescript"
                code={getCodeSample(selectedSkill.name)}
                autoType={false}
              />
            </div>
          </MacWindow>
        </div>
      </div>
    </section>
  );
};
