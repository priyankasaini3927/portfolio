import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Terminal as TerminalIcon, CornerDownLeft, ChevronRight, Sparkles, RefreshCw, Layers } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { TERMINAL_COMMANDS } from '../data/portfolioData';

export default function Terminal({ onNavigate }) {
  const [activeCmd, setActiveCmd] = useState('whoami');
  const [history, setHistory] = useState([
    {
      command: 'whoami',
      output: TERMINAL_COMMANDS.whoami.output,
      time: '18:55:00'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const outputEndRef = useRef(null);

  const executeCommand = (cmdKey, scroll = false) => {
    const key = cmdKey.toLowerCase().trim().replace('$', '').trim();
    const cmdData = TERMINAL_COMMANDS[key];

    const now = new Date().toLocaleTimeString('en-US', { hour12: false });

    if (cmdData) {
      setActiveCmd(key);
      setHistory((prev) => [
        ...prev,
        { command: cmdData.command, output: cmdData.output, time: now }
      ]);
      if (scroll && cmdData.actionTarget && onNavigate) {
        setTimeout(() => {
          onNavigate(cmdData.actionTarget);
        }, 500);
      }
    } else if (key === 'clear') {
      setHistory([]);
    } else if (key === 'help') {
      setHistory((prev) => [
        ...prev,
        {
          command: 'help',
          output: [
            'Available CLI Commands:',
            '  whoami    - Display engineer identity & background',
            '  focus     - Display core interests and engineering positioning',
            '  skills    - List technologies and frameworks matrix',
            '  projects  - Show featured and secondary project architectures',
            '  journey   - View milestones and timeline progression',
            '  status    - Check current operational state',
            '  contact   - Show communication channels and email',
            '  clear     - Clear the terminal history'
          ],
          time: now
        }
      ]);
    } else {
      setHistory((prev) => [
        ...prev,
        {
          command: key,
          output: [`zsh: command not found: "${key}". Type 'help' for available commands.`],
          time: now
        }
      ]);
    }
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && inputVal.trim()) {
      executeCommand(inputVal);
    }
  };

  useEffect(() => {
    outputEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  return (
    <section id="terminal" className="py-28 relative z-10 border-t border-white/[0.06] bg-gradient-to-b from-transparent via-[#060814]/40 to-transparent">
      <div className="max-w-[1440px] mx-auto px-8">
        <SectionHeader
          number="06"
          eyebrow="Interactive CLI Console"
          title="AI Engineer Terminal"
          subtitle="An interactive developer workstation to inspect my tech stack, projects, and positioning through command-line interaction."
        />

        {/* Terminal Main Window Container */}
        <div className="max-w-5xl mx-auto rounded-[28px] bg-[#05070e] border border-purple-500/35 shadow-[0_25px_80px_rgba(0,0,0,0.7)] overflow-hidden">
          
          {/* Terminal Window Header */}
          <div className="bg-[#080b18] px-6 py-4 border-b border-white/[0.07] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 border border-red-400/40 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 border border-yellow-400/40 inline-block" />
                <span className="w-3 h-3 rounded-full bg-green-500/80 border border-green-400/40 inline-block" />
              </div>
              <span className="font-mono text-xs text-slate-400 ml-2 flex items-center gap-2">
                <TerminalIcon size={14} className="text-purple-400" />
                <span>priyanka@ai-workstation ~ zsh</span>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setHistory([])}
                className="font-mono text-[11px] text-slate-400 hover:text-white px-2.5 py-1 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] transition-colors"
              >
                clear
              </button>
              <span className="font-mono text-[10px] text-cyan-300 bg-cyan-950/70 border border-cyan-500/40 px-2.5 py-0.5 rounded-full">
                ACTIVE_SHELL
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Quick Command Selector Sidebar (4 Cols on desktop) */}
            <div className="lg:col-span-4 p-6 bg-[#070a16] border-b lg:border-b-0 lg:border-r border-white/[0.06]">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3.5 px-2 flex items-center justify-between">
                <span>Quick Commands</span>
                <span className="text-[10px] text-purple-400">click to run</span>
              </div>

              <div className="space-y-1.5">
                {Object.keys(TERMINAL_COMMANDS).map((key) => {
                  const isSelected = activeCmd === key;
                  return (
                    <button
                      key={key}
                      onClick={() => executeCommand(key, true)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono text-left transition-all ${
                        isSelected
                          ? 'bg-purple-950/70 border border-purple-500/40 text-purple-200 shadow-[0_0_15px_rgba(139,92,246,0.15)]'
                          : 'text-slate-400 hover:text-white hover:bg-white/[0.03] border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-cyan-400">$</span>
                        <span>{key}</span>
                      </span>
                      <ChevronRight size={13} className="text-slate-400" />
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] text-[11px] font-mono text-slate-400 leading-relaxed">
                💡 <strong className="text-slate-300">Pro-tip:</strong> Click any command above to trigger the terminal response and smooth-scroll to that section.
              </div>
            </div>

            {/* Terminal Screen Output (8 Cols on desktop) */}
            <div className="lg:col-span-8 p-7 font-mono text-xs min-h-[380px] max-h-[480px] overflow-y-auto flex flex-col justify-between bg-[#04060d]">
              <div className="space-y-6">
                {/* Greeting */}
                <div className="text-slate-400 border-b border-white/[0.05] pb-3 text-[11px]">
                  Priyanka Portfolio CLI [Version 2.0.26] — Type <span className="text-cyan-300 font-semibold">'help'</span> for list of commands.
                </div>

                {/* History Output */}
                {history.map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center gap-2 text-slate-300">
                      <span className="text-purple-400 font-semibold">priyanka@portfolio</span>
                      <span className="text-slate-400">~</span>
                      <span className="text-cyan-400">$</span>
                      <span className="text-white font-medium">{item.command}</span>
                      <span className="text-slate-400 text-[10px] ml-auto">{item.time}</span>
                    </div>

                    <div className="pl-4 space-y-1 text-slate-300 border-l border-purple-500/30">
                      {item.output.map((line, lineIdx) => (
                        <div key={lineIdx} className="leading-relaxed">
                          {line.startsWith('●') ? (
                            <span className="text-emerald-400 font-medium">{line}</span>
                          ) : line.startsWith('→') || line.startsWith('1.') || line.startsWith('2.') || line.startsWith('3.') ? (
                            <span className="text-cyan-300">{line}</span>
                          ) : (
                            line
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <div ref={outputEndRef} />
              </div>

              {/* Active Prompt Input */}
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-2 text-slate-300">
                <span className="text-purple-400 font-semibold shrink-0">priyanka@portfolio</span>
                <span className="text-slate-400 shrink-0">~</span>
                <span className="text-cyan-400 shrink-0">$</span>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type command (e.g. whoami, focus, projects, status) & enter..."
                  className="flex-1 bg-transparent border-none outline-none text-white font-mono text-xs placeholder:text-slate-400"
                />
                <button
                  onClick={() => inputVal.trim() && executeCommand(inputVal)}
                  className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-purple-950/60 text-slate-300 hover:text-white transition-colors"
                  title="Execute command"
                >
                  <CornerDownLeft size={14} />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
