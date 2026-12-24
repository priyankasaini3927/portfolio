import React, { useState, useRef, useEffect } from 'react';
import { Html } from '@react-three/drei';
import { Terminal as TerminalIcon, CornerDownLeft, ChevronRight } from 'lucide-react';
import { TERMINAL_COMMANDS } from '../../../data/portfolioData';

export default function TerminalZone({ onNavigate }) {
  const [activeCmd, setActiveCmd] = useState('whoami');
  const [history, setHistory] = useState([
    {
      command: 'whoami',
      output: TERMINAL_COMMANDS.whoami.output,
      time: '20:00:00',
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const outputEndRef = useRef(null);

  const executeCommand = (cmdKey, shouldJump = false) => {
    const key = cmdKey.toLowerCase().trim().replace('$', '').trim();
    const cmdData = TERMINAL_COMMANDS[key];
    const now = new Date().toLocaleTimeString('en-US', { hour12: false });

    if (cmdData) {
      setActiveCmd(key);
      setHistory((prev) => [
        ...prev,
        { command: cmdData.command, output: cmdData.output, time: now },
      ]);
      if (shouldJump && cmdData.actionTarget && onNavigate) {
        onNavigate(cmdData.actionTarget);
      }
    } else if (key === 'clear') {
      setHistory([]);
    } else if (key === 'help') {
      setHistory((prev) => [
        ...prev,
        {
          command: 'help',
          output: [
            'Available 3D System Commands:',
            '  whoami    - Display engineer identity & background',
            '  focus     - Display core focus & engineering philosophy',
            '  skills    - Jump 3D camera to Tech Orbit Matrix',
            '  projects  - Jump 3D camera to Project Gallery',
            '  journey   - Jump 3D camera to Trajectory Zone',
            '  status    - Check current operational state',
            '  contact   - Jump 3D camera to Finale Gateway',
            '  clear     - Clear terminal history',
          ],
          time: now,
        },
      ]);
    } else {
      setHistory((prev) => [
        ...prev,
        {
          command: key,
          output: [`zsh: command not found: "${key}". Type 'help' for commands.`],
          time: now,
        },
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
    <group position={[0, 0, -150]}>
      {/* 3D Floating Workstation Window */}
      <Html
        position={[0, 0, 0]}
        center
        transform
        distanceFactor={4.6}
        className="w-[820px] select-none pointer-events-auto"
      >
        <div className="rounded-[30px] bg-[#05070e]/95 border border-purple-500/40 shadow-[0_30px_90px_rgba(0,0,0,0.85)] backdrop-blur-2xl overflow-hidden">
          
          {/* Top Bar */}
          <div className="bg-[#080b18] px-6 py-4 border-b border-white/[0.07] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="font-mono text-xs text-slate-400 ml-2 flex items-center gap-1.5">
                <TerminalIcon size={14} className="text-purple-400" />
                <span>priyanka@3d-workstation // zsh</span>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setHistory([])}
                className="font-mono text-[10px] text-slate-400 hover:text-white px-2 py-0.5 rounded bg-white/[0.03]"
              >
                clear
              </button>
              <span className="font-mono text-[10px] text-cyan-300 bg-cyan-950/70 border border-cyan-500/40 px-2.5 py-0.5 rounded-full">
                SPATIAL_CLI
              </span>
            </div>
          </div>

          <div className="grid grid-cols-12">
            {/* Quick Actions Sidebar (4 Cols) */}
            <div className="col-span-4 p-5 bg-[#070a16] border-r border-white/[0.06]">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
                <span>Commands</span>
                <span className="text-[9px] text-purple-400">click to jump</span>
              </div>
              <div className="space-y-1">
                {Object.keys(TERMINAL_COMMANDS).map((key) => (
                  <button
                    key={key}
                    onClick={() => executeCommand(key, true)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-mono text-left transition-all ${
                      activeCmd === key
                        ? 'bg-purple-950/70 border border-purple-500/40 text-purple-200 shadow-sm'
                        : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
                    }`}
                  >
                    <span>${key}</span>
                    <ChevronRight size={12} className="text-slate-500" />
                  </button>
                ))}
              </div>
            </div>

            {/* Terminal Output Log (8 Cols) */}
            <div className="col-span-8 p-6 font-mono text-xs min-h-[340px] max-h-[420px] overflow-y-auto flex flex-col justify-between bg-[#04060d]">
              <div className="space-y-4">
                <div className="text-slate-400 border-b border-white/[0.05] pb-2 text-[11px]">
                  3D AI Workstation CLI [Ready] — Type or click commands.
                </div>

                {history.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center gap-2 text-slate-300">
                      <span className="text-purple-400">priyanka@3d</span>
                      <span className="text-cyan-400">$</span>
                      <span className="text-white font-medium">{item.command}</span>
                      <span className="text-slate-500 text-[10px] ml-auto">{item.time}</span>
                    </div>
                    <div className="pl-3 space-y-0.5 text-slate-300 border-l border-purple-500/30">
                      {item.output.map((line, lIdx) => (
                        <div key={lIdx} className="leading-relaxed">
                          {line.startsWith('●') ? (
                            <span className="text-emerald-400">{line}</span>
                          ) : line.startsWith('1.') || line.startsWith('2.') || line.startsWith('3.') ? (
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

              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center gap-2 text-slate-300">
                <span className="text-purple-400 font-bold shrink-0">$</span>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type whoami, skills, projects, contact & hit enter..."
                  className="flex-1 bg-transparent border-none outline-none text-white font-mono text-xs placeholder:text-slate-500"
                />
                <button
                  onClick={() => inputVal.trim() && executeCommand(inputVal)}
                  className="p-1 rounded bg-white/[0.05] hover:bg-purple-950/60 text-slate-300"
                >
                  <CornerDownLeft size={13} />
                </button>
              </div>
            </div>
          </div>

        </div>
      </Html>
    </group>
  );
}
