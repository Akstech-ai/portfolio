import React, { useState, useEffect } from 'react';
import { Command, Terminal, Sparkles, CheckCircle2 } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
  developerName: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete, developerName }) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const bootLogs = [
    "POST Kernel check... OK",
    "Initializing macOS Sequoia 15.2 WebAssembly runtime...",
    "Mounting project filesystems (~/projects, ~/skills)...",
    "Loading Gemini AI streaming pipeline engine...",
    "Injecting dark obsidian glassmorphism styles...",
    "Compiling interactive terminal shell & code modules...",
    `Portfolio Studio for ${developerName} initialized.`
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete(), 300);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 15) + 5;
        const stepIdx = Math.min(
          Math.floor((next / 100) * bootLogs.length),
          bootLogs.length - 1
        );
        setCurrentStep(stepIdx);
        return Math.min(next, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 font-mono select-none">
      <div className="max-w-md w-full space-y-8 text-center">
        {/* macOS / Tech Logo */}
        <div className="relative inline-flex items-center justify-center">
          <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-emerald-500/20 rounded-full blur-xl animate-pulse" />
          <div className="w-20 h-20 rounded-3xl bg-slate-900 border border-slate-700/80 shadow-2xl flex items-center justify-center relative z-10">
            <Command className="w-10 h-10 text-cyan-400" />
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <h1 className="text-xl font-bold tracking-tight text-white flex items-center justify-center gap-2">
            <span>{developerName}</span>
            <span className="text-cyan-400 text-xs px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-800">macOS Studio</span>
          </h1>
          <p className="text-xs text-slate-400">Booting developer workspace & project showcase...</p>
        </div>

        {/* Boot Logs Terminal */}
        <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-left text-xs space-y-1 shadow-inner h-28 overflow-hidden">
          <div className="flex items-center gap-2 text-slate-500 text-[10px] pb-1 border-b border-slate-800">
            <Terminal className="w-3 h-3 text-cyan-400" />
            <span>syslogd -- boot.log</span>
          </div>
          <div className="pt-1 text-cyan-300/90 text-[11px] leading-relaxed">
            {bootLogs.slice(0, currentStep + 1).map((log, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                <span className="truncate">{log}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-400 font-semibold">
            <span>System Initialization</span>
            <span className="text-cyan-400">{progress}%</span>
          </div>
          <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
            <div
              className="bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-400 h-full rounded-full transition-all duration-150 ease-out shadow-[0_0_12px_rgba(34,211,238,0.5)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Skip button */}
        <button
          onClick={onComplete}
          className="text-xs text-slate-400 hover:text-cyan-300 underline transition-colors cursor-pointer pt-2"
        >
          Skip boot intro →
        </button>
      </div>
    </div>
  );
};
