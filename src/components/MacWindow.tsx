import React, { useState } from 'react';
import { Maximize2, Minimize2, X, Copy, Check, Terminal, ExternalLink, Code } from 'lucide-react';

interface MacWindowProps {
  id?: string;
  title: string;
  path?: string;
  children: React.ReactNode;
  className?: string;
  headerRight?: React.ReactNode;
  showTabs?: boolean;
  activeTab?: string;
  tabs?: { id: string; label: string; icon?: React.ReactNode }[];
  onTabChange?: (tabId: string) => void;
  onClose?: () => void;
  allowExpand?: boolean;
}

export const MacWindow: React.FC<MacWindowProps> = ({
  id,
  title,
  path,
  children,
  className = '',
  headerRight,
  showTabs = false,
  activeTab,
  tabs = [],
  onTabChange,
  onClose,
  allowExpand = true,
}) => {
  const [isMaximized, setIsMaximized] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [copiedPath, setCopiedPath] = useState(false);

  const handleCopyPath = () => {
    if (path) {
      navigator.clipboard.writeText(path);
      setCopiedPath(true);
      setTimeout(() => setCopiedPath(false), 2000);
    }
  };

  if (isMinimized) {
    return (
      <div 
        id={id}
        className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700/60 text-xs font-mono text-slate-300 shadow-lg backdrop-blur-md cursor-pointer hover:bg-slate-800 transition-all"
        onClick={() => setIsMinimized(false)}
      >
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>
        <span className="font-semibold text-cyan-400">{title}</span>
        <span className="text-slate-500 text-[10px]">(Minimized - click to restore)</span>
      </div>
    );
  }

  return (
    <div
      id={id}
      className={`rounded-2xl border transition-all duration-300 shadow-2xl overflow-hidden backdrop-blur-xl ${
        isMaximized
          ? 'fixed inset-4 z-50 bg-slate-950/95 dark:bg-slate-950/95 border-slate-700/80 ring-1 ring-cyan-500/30'
          : 'bg-slate-900/90 dark:bg-slate-950/90 bg-white/90 border-slate-200 dark:border-slate-800/80 shadow-slate-900/20 dark:shadow-cyan-950/20'
      } ${className}`}
    >
      {/* macOS Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-100/80 dark:bg-slate-900/80 border-b border-slate-200/80 dark:border-slate-800/80 select-none">
        {/* Left: Window Controls (Traffic Lights) */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (onClose) onClose();
              else setIsMinimized(true);
            }}
            title="Close / Minimize"
            className="w-3 h-3 rounded-full bg-rose-500 hover:bg-rose-600 flex items-center justify-center group transition-colors shadow-inner"
          >
            <X className="w-2 h-2 text-rose-950 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <button
            onClick={() => setIsMinimized(true)}
            title="Minimize"
            className="w-3 h-3 rounded-full bg-amber-500 hover:bg-amber-600 flex items-center justify-center group transition-colors shadow-inner"
          >
            <Minimize2 className="w-2 h-2 text-amber-950 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <button
            onClick={() => allowExpand && setIsMaximized(!isMaximized)}
            title={isMaximized ? "Restore window" : "Maximize window"}
            className="w-3 h-3 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center group transition-colors shadow-inner"
          >
            <Maximize2 className="w-2 h-2 text-emerald-950 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>

        {/* Center: Title / macOS Path Pill */}
        <div className="flex items-center gap-2 max-w-[60%] truncate">
          {path ? (
            <div 
              onClick={handleCopyPath}
              title="Click to copy path"
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-200/60 dark:bg-slate-800/60 border border-slate-300/40 dark:border-slate-700/50 text-[11px] font-mono text-slate-700 dark:text-slate-300 cursor-pointer hover:border-cyan-500/50 transition-colors truncate"
            >
              <Terminal className="w-3 h-3 text-cyan-600 dark:text-cyan-400 shrink-0" />
              <span className="truncate">{path}</span>
              {copiedPath ? (
                <Check className="w-3 h-3 text-emerald-500 shrink-0" />
              ) : (
                <Copy className="w-3 h-3 text-slate-400 opacity-60 hover:opacity-100 shrink-0" />
              )}
            </div>
          ) : (
            <span className="text-xs font-semibold font-mono text-slate-700 dark:text-slate-300 tracking-tight">
              {title}
            </span>
          )}
        </div>

        {/* Right Header Controls */}
        <div className="flex items-center gap-2">
          {headerRight}
        </div>
      </div>

      {/* Tabs if provided */}
      {showTabs && tabs.length > 0 && (
        <div className="flex items-center gap-1 px-3 py-1.5 bg-slate-100/50 dark:bg-slate-900/50 border-b border-slate-200/60 dark:border-slate-800/60 text-xs font-mono overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange?.(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-slate-800 text-cyan-600 dark:text-cyan-400 font-medium shadow-sm border border-slate-200 dark:border-slate-700'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/40'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Window Body */}
      <div className={`p-4 sm:p-5 overflow-auto ${isMaximized ? 'h-[calc(100%-80px)]' : ''}`}>
        {children}
      </div>
    </div>
  );
};
