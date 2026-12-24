import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';

export default function Navbar3D({ activeZone, onNavigate }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none py-6 px-8 lg:px-14">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="pointer-events-auto group flex items-center gap-3 text-left focus:outline-none bg-[#0e111a]/70 backdrop-blur-xl border border-white/[0.08] px-4 py-2 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition-all hover:border-white/[0.16]"
        >
          <div className="w-6 h-6 rounded-full bg-purple-500/15 flex items-center justify-center text-purple-300">
            <Sparkles size={13} />
          </div>
          <span className="font-heading font-semibold text-xs tracking-[0.18em] text-white">
            PRIYANKA
          </span>
        </button>

        {/* Minimal Navigation Bar */}
        <nav className="pointer-events-auto hidden md:flex items-center gap-1 bg-[#0e111a]/75 backdrop-blur-2xl border border-white/[0.08] px-3.5 py-1.5 rounded-full shadow-[0_15px_35px_rgba(0,0,0,0.5)]">
          {NAV_LINKS.map((link) => {
            const isActive = activeZone === link.id;
            return (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`relative px-4 py-1.5 text-xs font-normal tracking-normal transition-all duration-200 ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeLuxuryNavIndicator"
                    className="absolute inset-x-3 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="pointer-events-auto flex items-center gap-3">
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-xs py-2 px-4"
          >
            <span>Resume</span>
          </a>

          <button
            onClick={() => onNavigate('contact')}
            className="btn-primary text-xs py-2 px-4.5"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={13} />
          </button>
        </div>

      </div>
    </header>
  );
}
