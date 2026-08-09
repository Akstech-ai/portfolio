import React, { useState, useEffect } from 'react';
import { Copy, Check, Play, RefreshCw, FileCode, Sparkles } from 'lucide-react';

interface CodeEditorProps {
  filename: string;
  language: string;
  code: string;
  autoType?: boolean;
  typingSpeed?: number;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  filename,
  language,
  code,
  autoType = false,
  typingSpeed = 15,
}) => {
  const [copied, setCopied] = useState(false);
  const [displayedCode, setDisplayedCode] = useState(autoType ? '' : code);
  const [isTyping, setIsTyping] = useState(autoType);

  useEffect(() => {
    if (!autoType) {
      setDisplayedCode(code);
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    setDisplayedCode('');
    let currentIndex = 0;

    const timer = setInterval(() => {
      if (currentIndex < code.length) {
        setDisplayedCode(code.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, typingSpeed);

    return () => clearInterval(timer);
  }, [code, autoType, typingSpeed]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRestartTypewriter = () => {
    setIsTyping(true);
    setDisplayedCode('');
    let currentIndex = 0;

    const timer = setInterval(() => {
      if (currentIndex < code.length) {
        setDisplayedCode(code.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, typingSpeed);
  };

  // Simple syntax highlight renderer
  const renderSyntaxLine = (line: string, index: number) => {
    // Basic regex highlights for keywords, strings, comments, types
    const isComment = line.trim().startsWith('//') || line.trim().startsWith('*') || line.trim().startsWith('/*');

    if (isComment) {
      return <span key={index} className="text-slate-500 italic">{line}</span>;
    }

    // Tokenizer approach for strings, keywords, numbers, methods
    const tokens = line.split(/(\s+|[(){}[\];,.<>:=+*-/]|"[^"]*"|'[^']*'|`[^`]*`)/);

    return (
      <span key={index}>
        {tokens.map((token, tIdx) => {
          if (!token) return null;

          // Strings
          if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
            return <span key={tIdx} className="text-emerald-400 dark:text-emerald-300">{token}</span>;
          }

          // Keywords
          if (['import', 'export', 'async', 'function', 'const', 'let', 'var', 'return', 'from', 'for', 'await', 'yield', 'interface', 'type', 'pub', 'fn', 'use', 'let', 'match', 'def', 'SELECT', 'FROM', 'WHERE'].includes(token)) {
            return <span key={tIdx} className="text-purple-400 font-semibold">{token}</span>;
          }

          // Types & Interfaces
          if (['string', 'number', 'boolean', 'void', 'any', 'Promise', 'Record', 'ParsedCommand', 'Pool', 'Server', 'GoogleGenAI'].includes(token)) {
            return <span key={tIdx} className="text-cyan-400 font-medium">{token}</span>;
          }

          // Function calls / Methods
          if (/^[a-zA-Z0-9_]+\(/.test(token)) {
            return <span key={tIdx} className="text-amber-300">{token}</span>;
          }

          // Numbers
          if (/^\d+$/.test(token)) {
            return <span key={tIdx} className="text-orange-400">{token}</span>;
          }

          return <span key={tIdx} className="text-slate-200 dark:text-slate-100">{token}</span>;
        })}
      </span>
    );
  };

  const lines = displayedCode.split('\n');

  return (
    <div className="rounded-xl overflow-hidden bg-slate-950 border border-slate-800/80 font-mono text-xs shadow-inner">
      {/* Top Bar inside Code Editor */}
      <div className="flex items-center justify-between px-3 py-2 bg-slate-900/90 border-b border-slate-800 text-slate-400">
        <div className="flex items-center gap-2">
          <FileCode className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-slate-300 font-semibold text-[11px]">{filename}</span>
          <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
            {language}
          </span>
          {isTyping && (
            <span className="flex items-center gap-1 text-[10px] text-amber-400 animate-pulse">
              <Sparkles className="w-3 h-3" /> Typing AI code...
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRestartTypewriter}
            title="Replay code typing animation"
            className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-slate-400" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Area with Line Numbers */}
      <div className="p-4 overflow-x-auto max-h-[380px] bg-slate-950 leading-relaxed text-[12px]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-slate-900/50 transition-colors">
                <td className="w-8 pr-4 text-right select-none text-slate-600 text-[11px] border-r border-slate-800/60 font-mono">
                  {idx + 1}
                </td>
                <td className="pl-4 whitespace-pre font-mono">
                  {renderSyntaxLine(line, idx)}
                  {isTyping && idx === lines.length - 1 && (
                    <span className="inline-block w-2 h-4 bg-cyan-400 ml-0.5 animate-pulse align-middle" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
