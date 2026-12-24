import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FileText, Send, Sparkles, Terminal, BrainCircuit, Cpu, Layers } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import HeroCanvas from './3d/HeroCanvas';
import { PERSONAL_INFO, FLOATING_TAGS } from '../data/portfolioData';

export default function Hero({ onNavigate }) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="relative min-h-[96vh] flex items-center pt-28 pb-20 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start z-20"
          >
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-6 shadow-[0_0_20px_rgba(6,182,212,0.18)] backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span>{PERSONAL_INFO.tagline}</span>
            </motion.div>

            {/* Sub-tag indicator */}
            <div className="font-mono text-xs text-purple-400 font-medium tracking-[0.25em] uppercase mb-3 flex items-center gap-3">
              <span>// 3D AI NEURAL WORKSPACE</span>
              <span className="w-10 h-px bg-purple-500/40"></span>
              <span className="text-slate-400">2026</span>
            </div>

            {/* Main Hero Name */}
            <h1 className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tight text-white leading-[1.02] mb-4">
              HI, I'M <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-indigo-200 to-cyan-300">
                {PERSONAL_INFO.name.toUpperCase()}
              </span>
            </h1>

            {/* Main Title & Secondary Identity */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-white tracking-tight">
                {PERSONAL_INFO.primaryRole}
              </span>
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.6)]"></span>
              <span className="font-mono text-xs sm:text-sm text-slate-300 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm">
                {PERSONAL_INFO.secondaryRole}
              </span>
            </div>

            {/* Supporting Copy */}
            <p className="text-slate-300 text-base sm:text-lg lg:text-xl font-normal max-w-xl leading-relaxed mb-8">
              {PERSONAL_INFO.heroDescription}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={() => onNavigate('projects')}
                className="btn-primary"
              >
                <span>View My Projects</span>
                <ArrowUpRight size={16} />
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="btn-secondary"
              >
                <Send size={15} className="text-cyan-400" />
                <span>Let's Connect</span>
              </button>
            </div>

            {/* Quick Links / Socials */}
            <div className="flex items-center gap-4 pt-6 border-t border-white/[0.08] w-full max-w-xl">
              <span className="text-xs font-mono uppercase text-slate-400 tracking-wider">Connect:</span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-mono text-slate-300 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-purple-400/50 transition-all shadow-sm"
                >
                  <GithubIcon size={14} className="text-purple-400" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-mono text-slate-300 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-cyan-400/50 transition-all shadow-sm"
                >
                  <LinkedinIcon size={14} className="text-cyan-400" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-mono text-slate-300 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-slate-400/50 transition-all shadow-sm"
                >
                  <FileText size={14} className="text-slate-400" />
                  <span>Resume</span>
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Hero: Hybrid 3D Neural Core + Dimensional Portrait Frame (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center min-h-[520px] lg:min-h-[580px]"
          >
            {/* 3D WebGL Neural Core Object in the background of portrait */}
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
              <HeroCanvas />
            </div>

            {/* Asymmetric Dimensional Portrait Frame Overlay */}
            <div className="hero-portrait-frame relative w-full max-w-[420px] aspect-[4/4.8] rounded-[38px] p-3 z-10 group shadow-[0_30px_90px_rgba(0,0,0,0.8)]">
              
              {/* Inner Dark Technical Canvas */}
              <div className="relative w-full h-full rounded-[30px] bg-[#070914]/90 backdrop-blur-md border border-white/[0.08] overflow-hidden flex flex-col justify-between p-6">
                
                {/* Tech Top Header Bar */}
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3.5 z-20">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_10px_#c084fc]"></span>
                    <span className="font-mono text-xs font-semibold tracking-wider text-slate-200">
                      AI_AGENT_CORE
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-cyan-300 bg-cyan-950/80 border border-cyan-500/40 px-2.5 py-0.5 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                    3D_NEURAL_ACTIVE
                  </span>
                </div>

                {/* Portrait Core Center */}
                <div className="relative flex-1 flex flex-col items-center justify-center my-3 overflow-hidden rounded-2xl">
                  {!imageError ? (
                    <img
                      src="/profile.jpg"
                      alt="Priyanka - AI/ML Engineer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover rounded-2xl absolute inset-0 z-10 transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : null}

                  {/* Fallback Graceful Tech Composition */}
                  <div className="relative flex flex-col items-center justify-center text-center p-6 z-0">
                    <div className="relative w-32 h-32 rounded-full border border-purple-500/30 flex items-center justify-center mb-4 bg-purple-950/40 shadow-[0_0_60px_rgba(139,92,246,0.3)]">
                      <div className="w-24 h-24 rounded-full border border-dashed border-cyan-400/40 animate-[spin_25s_linear_infinite] flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600/50 to-cyan-600/50 border border-white/20 flex items-center justify-center text-2xl font-heading font-bold text-white shadow-inner">
                          P
                        </div>
                      </div>
                    </div>
                    
                    <div className="font-heading font-bold text-lg text-white mb-1">
                      Priyanka
                    </div>
                    <div className="font-mono text-xs text-purple-300/90 mb-2">
                      B.Tech AI & Data Science
                    </div>
                    <div className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-300 bg-white/[0.04] px-3 py-1 rounded-full border border-white/[0.08]">
                      <Cpu size={12} className="text-cyan-400" />
                      <span>AI/ML + Automation</span>
                    </div>
                  </div>
                </div>

                {/* Frame Bottom Pipeline Tracker */}
                <div className="pt-3.5 border-t border-white/[0.06] flex items-center justify-between font-mono text-[11px] text-slate-400 z-20">
                  <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                    <BrainCircuit size={14} className="text-purple-400" />
                    BUILD • TRAIN • DEPLOY
                  </span>
                  <span className="text-cyan-400/80">3D_HYBRID_V2</span>
                </div>
              </div>

              {/* Floating 3D Integrated Micro Labels */}
              {FLOATING_TAGS.map((tag, idx) => (
                <motion.div
                  key={tag.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    y: [0, -5, 0]
                  }}
                  transition={{
                    opacity: { duration: 0.5, delay: tag.delay },
                    scale: { duration: 0.5, delay: tag.delay },
                    y: {
                      duration: 4.5 + (idx % 3),
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.5
                    }
                  }}
                  style={{
                    position: 'absolute',
                    left: tag.x,
                    top: tag.y,
                    transform: 'translate(-50%, -50%)',
                    zIndex: 30
                  }}
                  className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#080b18]/95 backdrop-blur-xl border border-purple-500/40 text-purple-200 text-xs font-mono shadow-[0_10px_30px_rgba(0,0,0,0.6)] pointer-events-none"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee]"></span>
                  <span>{tag.text}</span>
                </motion.div>
              ))}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
