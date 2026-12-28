import React, { useState, useRef, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Send, FileText, Sparkles, BrainCircuit, Code2, Workflow, Layers3, Database, Cloud, CheckCircle2, Play, CornerDownLeft, ChevronRight, Mail, Copy, Check, Award, Trophy } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Icons';
import Hero from '../hero/Hero';
const ProjectShowcase = lazy(() => import('../ProjectShowcase'));
const JourneyTimeline3D = lazy(() => import('../JourneyTimeline3D'));
import ErrorBoundary from './ErrorBoundary';
import { PERSONAL_INFO, ABOUT_CARDS, TECH_STACK, PROJECTS, JOURNEY_TIMELINE, ACHIEVEMENTS, TERMINAL_COMMANDS } from '../../data/portfolioData';

const ABOUT_ICON_MAP = {
  BrainCircuit,
  Code2,
  Workflow,
};

const TECH_ICON_MAP = {
  BrainCircuit,
  Workflow,
  Layers3,
  Database,
  Cloud,
  Code2,
};

export default function SpatialHUD({ activeZone, onNavigate }) {
  const [copied, setCopied] = useState(false);
  const [selectedTech, setSelectedTech] = useState(null);

  // Terminal state for small signature installation
  const [termCmd, setTermCmd] = useState('whoami');
  const [termHistory, setTermHistory] = useState([
    { command: 'whoami', output: TERMINAL_COMMANDS.whoami.output }
  ]);
  const [termInput, setTermInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState(['whoami']);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const termOutputRef = useRef(null);

  useEffect(() => {
    if (termOutputRef.current) {
      termOutputRef.current.scrollTop = termOutputRef.current.scrollHeight;
    }
  }, [termHistory]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleTermCommand = (cmdKey) => {
    const key = cmdKey.toLowerCase().trim().replace(/^\$/, '').trim();
    if (!key) return;

    setCmdHistory((prev) => (prev[prev.length - 1] === key ? prev : [...prev, key]));
    setHistoryIdx(-1);

    if (key === 'clear') {
      setTermCmd(null);
      setTermHistory([]);
      setTermInput('');
      return;
    }

    if (key === 'help') {
      setTermCmd(null);
      setTermHistory((prev) => [
        ...prev,
        {
          command: 'help',
          output: [
            "Available commands:",
            "  whoami   - Identity, role, and mission",
            "  skills   - Technical stack & tools",
            "  projects - Featured engineering projects",
            "  journey  - Learning & building timeline",
            "  focus    - Core interests & approach",
            "  status   - Current availability",
            "  contact  - Email, GitHub, and LinkedIn",
            "  help     - Show this command list",
            "  clear    - Clear terminal output"
          ]
        }
      ]);
      setTermInput('');
      return;
    }

    const data = TERMINAL_COMMANDS[key];
    if (data) {
      setTermCmd(key);
      setTermHistory((prev) => [...prev, { command: data.command, output: data.output }]);
    } else {
      setTermCmd(null);
      setTermHistory((prev) => [
        ...prev,
        {
          command: key,
          output: [`Command not recognized: "${key}". Type 'help' to see available commands.`]
        }
      ]);
    }
    setTermInput('');
  };

  const handleTermKeyDown = (e) => {
    if (e.key === 'Enter') {
      if (termInput.trim()) {
        handleTermCommand(termInput);
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      if (cmdHistory.length === 0) return;
      e.preventDefault();
      const nextIdx = historyIdx === -1 ? cmdHistory.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setTermInput(cmdHistory[nextIdx]);
      return;
    }

    if (e.key === 'ArrowDown') {
      if (historyIdx === -1) return;
      e.preventDefault();
      if (historyIdx >= cmdHistory.length - 1) {
        setHistoryIdx(-1);
        setTermInput('');
      } else {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setTermInput(cmdHistory[nextIdx]);
      }
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const prefix = termInput.toLowerCase().trim().replace(/^\$/, '').trim();
      const allCommands = [...Object.keys(TERMINAL_COMMANDS), 'help', 'clear'];
      const matches = prefix ? allCommands.filter((c) => c.startsWith(prefix)) : allCommands;
      if (matches.length === 1) {
        setTermInput(matches[0]);
      } else if (matches.length > 1) {
        setTermHistory((prev) => [
          ...prev,
          { command: prefix || 'tab', output: [`Matches: ${matches.join('  ')}`] }
        ]);
      }
    }
  };

  const featuredProject = PROJECTS.find((p) => p.featured);
  const secondaryProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <div className="fixed inset-0 pointer-events-none z-30 flex items-center justify-center p-0 overflow-hidden">
      <AnimatePresence mode="wait">

        {/* ================= AREA 01: HERO ================= */}
        {activeZone === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full pointer-events-auto"
          >
            <Hero onNavigate={onNavigate} />
          </motion.div>
        )}

        {/* ================= AREA 02: ABOUT ================= */}
        {activeZone === 'about' && (
          <motion.div
            key="about"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[1300px] pointer-events-auto"
          >
            <div className="glass-card p-6 sm:p-10 lg:p-12 rounded-[36px] max-h-[calc(100dvh-8.5rem)] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <div className="max-w-3xl mb-10">
                <span className="text-xs font-medium uppercase tracking-widest text-purple-300 block mb-2">
                  About
                </span>
                <h2 className="font-heading font-medium text-3xl sm:text-4xl text-white leading-tight mb-4">
                  {PERSONAL_INFO.aboutHeadline}
                </h2>
                <p className="text-slate-300 text-base leading-relaxed font-normal">
                  {PERSONAL_INFO.aboutParagraph}
                </p>
              </div>

              {/* 3 Calm Capability Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ABOUT_CARDS.map((card, idx) => {
                  const IconComponent = ABOUT_ICON_MAP[card.iconName] || Sparkles;
                  return (
                    <div key={card.id} className="p-7 rounded-3xl bg-white/[0.02] border border-white/[0.06] hover:border-purple-400/30 transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-400/20 flex items-center justify-center text-purple-300">
                            <IconComponent size={18} />
                          </div>
                          <span className="text-xs text-slate-500 font-medium">0{idx + 1}</span>
                        </div>
                        <h3 className="font-heading font-medium text-lg text-white mb-1">{card.title}</h3>
                        <div className="text-xs text-purple-300 mb-3">{card.subtitle}</div>
                        <p className="text-slate-400 text-xs leading-relaxed mb-6 font-normal">{card.description}</p>
                      </div>
                      <div className="pt-3 border-t border-white/[0.05] flex flex-wrap gap-1.5">
                        {card.tags.map((t) => (
                          <span key={t} className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.03] text-slate-300 font-normal">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* ================= AREA 03: TECH STACK ================= */}
        {activeZone === 'skills' && (
          <motion.div
            key="skills"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[1300px] pointer-events-auto"
          >
            <div className="glass-card p-6 sm:p-10 lg:p-12 rounded-[36px] max-h-[calc(100dvh-8.5rem)] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-medium uppercase tracking-widest text-purple-300 block mb-2">
                    Skills & Tools
                  </span>
                  <h2 className="font-heading font-medium text-3xl sm:text-4xl text-white">
                    Technology Constellation
                  </h2>
                </div>
                {selectedTech ? (
                  <div className="p-3 px-5 rounded-2xl bg-purple-500/10 border border-purple-400/20 text-xs">
                    <span className="text-white font-medium">{selectedTech.name}</span>
                    <span className="text-slate-400 mx-2">•</span>
                    <span className="text-purple-300">{selectedTech.category}</span>
                  </div>
                ) : (
                  <div className="text-xs text-slate-400">
                    Hover, focus, or tap a technology
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {TECH_STACK.map((cat, idx) => {
                  const IconComponent = TECH_ICON_MAP[cat.iconName] || Sparkles;
                  const isPrimary = idx < 2;
                  return (
                    <div
                      key={cat.category}
                      className={`p-6 rounded-3xl border transition-all ${
                        isPrimary
                          ? 'bg-purple-500/[0.04] border-purple-400/25 hover:border-purple-400/45'
                          : 'bg-white/[0.02] border-white/[0.06] hover:border-purple-400/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                              isPrimary
                                ? 'bg-purple-500/15 border border-purple-400/30 text-purple-300'
                                : 'bg-white/[0.04] border border-white/[0.08] text-slate-300'
                            }`}
                          >
                            <IconComponent size={16} />
                          </div>
                          <h4 className="font-heading font-medium text-sm text-white">{cat.category}</h4>
                        </div>
                        <span className="text-xs text-slate-500">0{idx + 1}</span>
                      </div>
                      <p className="text-slate-400 text-xs mb-4 leading-relaxed font-normal min-h-[32px]">{cat.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.skills.map((s) => {
                          const isSelected = selectedTech?.name === s.name && selectedTech?.category === cat.category;
                          return (
                            <button
                              key={s.name}
                              type="button"
                              onMouseEnter={() => setSelectedTech({ name: s.name, category: cat.category, description: cat.description })}
                              onFocus={() => setSelectedTech({ name: s.name, category: cat.category, description: cat.description })}
                              onClick={() => setSelectedTech({ name: s.name, category: cat.category, description: cat.description })}
                              className={`px-3 py-1 rounded-full border text-xs font-normal transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                                isSelected
                                  ? 'bg-purple-500/20 border-purple-400/50 text-white'
                                  : 'bg-white/[0.03] hover:bg-purple-500/15 border-white/[0.06] hover:border-purple-400/30 text-slate-200'
                              }`}
                            >
                              {s.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* ================= AREA 04: PROJECTS — CINEMATIC SLIDESHOW ================= */}
        {activeZone === 'projects' && (
          <motion.div
            key="projects"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[1360px] pointer-events-auto"
          >
            <ErrorBoundary fallbackTitle="Projects Showcase" fallbackMessage="The Projects showcase initialized safely. Click retry to reload the product stage.">
              <ProjectShowcase />
            </ErrorBoundary>
          </motion.div>
        )}

        {/* ================= AREA 05: JOURNEY — 3D SPATIAL TIMELINE ================= */}
        {activeZone === 'journey' && (
          <motion.div
            key="journey"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[1360px] pointer-events-auto"
          >
            <ErrorBoundary
              fallbackTitle="Engineering Journey"
              fallbackMessage="Journey timeline initialized safely. Click retry to reload full spatial timeline."
            >
              <Suspense fallback={
                <div className="glass-card p-10 text-center text-slate-300">
                  Loading 3D journey...
                </div>
              }>
                <JourneyTimeline3D />
              </Suspense>
            </ErrorBoundary>
          </motion.div>
        )}

        {/* ================= AREA 06: ACHIEVEMENTS ================= */}
        {activeZone === 'achievements' && (
          <motion.div
            key="achievements"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[1100px] pointer-events-auto"
          >
            <div className="glass-card p-6 sm:p-10 lg:p-12 rounded-[36px] max-h-[calc(100dvh-8.5rem)] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <span className="text-xs font-medium uppercase tracking-widest text-purple-300 block mb-2">
                Recognition
              </span>
              <h2 className="font-heading font-medium text-3xl sm:text-4xl text-white mb-8">
                Achievements & Experience
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ACHIEVEMENTS.map((item, idx) => (
                  <div key={item.id} className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06] hover:border-purple-400/30 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-400/20 flex items-center justify-center text-purple-300">
                            {item.iconName === 'Trophy' ? <Trophy size={16} /> : <Award size={16} />}
                          </span>
                          <span className="text-xs font-medium text-purple-300">{item.organization}</span>
                        </div>
                        <span className="text-xs text-slate-200 bg-purple-500/10 px-3 py-0.5 rounded-full border border-purple-400/25">
                          {item.badge}
                        </span>
                      </div>
                      <h4 className="text-xl sm:text-2xl font-heading font-medium text-white mb-1.5">{item.title}</h4>
                      <div className="text-slate-400 text-xs mb-4">
                        {item.category}
                        {item.technology ? ` • ${item.technology}` : ''}
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed mb-6 font-normal">{item.description}</p>
                    </div>
                    <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
                      {item.projectUrl ? (
                        <a
                          href={item.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-purple-300 hover:text-white transition-colors"
                        >
                          <GithubIcon size={14} />
                          <span>View Project</span>
                          <ArrowUpRight size={13} />
                        </a>
                      ) : (
                        <span className="text-emerald-400 flex items-center gap-1.5"><CheckCircle2 size={14} /> Verified</span>
                      )}
                      <span>0{idx + 1}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ================= AREA 07: TERMINAL (Refined Creative Installation) ================= */}
        {activeZone === 'terminal' && (
          <motion.div
            key="terminal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[960px] pointer-events-auto"
          >
            <div className="glass-card p-8 sm:p-10 rounded-[36px]">
              <div className="mb-6">
                <span className="text-xs font-medium uppercase tracking-widest text-purple-300 block mb-1">
                  Interactive Installation
                </span>
                <h2 className="font-heading font-medium text-2xl sm:text-3xl text-white">
                  Developer Console
                </h2>
              </div>

              <div className="rounded-3xl bg-[#080a11]/90 border border-white/[0.08] overflow-hidden">
                <div className="px-4 sm:px-6 py-3 border-b border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs text-slate-400 font-mono">priyanka@portfolio</span>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {Object.keys(TERMINAL_COMMANDS).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => handleTermCommand(k)}
                        className={`text-xs px-2.5 py-0.5 rounded-full font-mono transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                          termCmd === k ? 'bg-purple-500/20 text-purple-300' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        ${k}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  ref={termOutputRef}
                  className="p-4 sm:p-6 font-mono text-xs min-h-[220px] max-h-[300px] overflow-y-auto flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    {termHistory.map((item, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="text-purple-300 break-words">$ {item.command}</div>
                        <div className="pl-3 border-l border-purple-500/30 text-slate-300 space-y-0.5">
                          {item.output.map((l, i) => (
                            <div key={i} className="break-words">{l}</div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center gap-2">
                    <span className="text-purple-400 font-bold">$</span>
                    <input
                      type="text"
                      aria-label="Developer terminal command input"
                      value={termInput}
                      onChange={(e) => setTermInput(e.target.value)}
                      onKeyDown={handleTermKeyDown}
                      placeholder="type command (try 'help')..."
                      className="flex-1 bg-transparent border-none outline-none text-white font-mono text-xs focus-visible:ring-1 focus-visible:ring-purple-400/60 rounded px-1"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ================= AREA 08: CONTACT ================= */}
        {activeZone === 'contact' && (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[1100px] pointer-events-auto"
          >
            <div className="glass-card p-10 sm:p-14 rounded-[36px]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <span className="text-xs font-medium uppercase tracking-widest text-purple-300 block">
                    Contact
                  </span>
                  <h2 className="text-4xl sm:text-5xl font-heading font-medium text-white leading-tight">
                    Let's build something intelligent.
                  </h2>
                  <p className="text-slate-300 text-base leading-relaxed font-normal">
                    Have an idea, project, opportunity, or interesting problem? Whether you are looking for an AI/ML intern or want to discuss automation pipelines, I'd love to connect.
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-sm text-slate-200">
                      {PERSONAL_INFO.email}
                    </div>
                    <button onClick={handleCopyEmail} className="px-4 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.1] text-xs text-slate-300 transition-colors">
                      {copied ? <span className="text-emerald-400 font-medium">Copied!</span> : <span>Copy Email</span>}
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-3">
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="btn-primary w-full justify-between py-3.5 px-5 text-sm font-medium">
                    <span>Send Direct Email</span>
                    <ArrowUpRight size={16} />
                  </a>
                  <a href={PERSONAL_INFO.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full justify-between py-3 px-5 text-xs">
                    <div className="flex items-center gap-2.5"><GithubIcon size={15} className="text-purple-300" /> GitHub Profile</div>
                    <span>↗</span>
                  </a>
                  <a href={PERSONAL_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full justify-between py-3 px-5 text-xs">
                    <div className="flex items-center gap-2.5"><LinkedinIcon size={15} className="text-cyan-300" /> LinkedIn Network</div>
                    <span>↗</span>
                  </a>
                  <a href={PERSONAL_INFO.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full justify-between py-3 px-5 text-xs">
                    <div className="flex items-center gap-2.5"><FileText size={15} className="text-slate-400" /> Resume PDF</div>
                    <span>↗</span>
                  </a>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400 font-normal">
                <span>© 2026 Priyanka • AI/ML Engineer</span>
                <button onClick={() => onNavigate('home')} className="text-purple-300 hover:text-white transition-colors">
                  ↑ Back to top
                </button>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
