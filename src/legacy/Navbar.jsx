import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Download, Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#04050a]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_35px_rgba(0,0,0,0.6)] py-3'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-3.5 text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-950/80 to-[#0c1024] border border-purple-500/30 flex items-center justify-center text-purple-300 group-hover:border-cyan-400/50 group-hover:text-cyan-300 transition-all shadow-[0_0_20px_rgba(139,92,246,0.2)]">
            <Sparkles size={18} />
          </div>
          <div>
            <div className="font-heading font-bold tracking-[0.22em] text-sm text-white group-hover:text-purple-200 transition-colors">
              PRIYANKA
            </div>
            <div className="font-mono text-[10px] text-slate-400 tracking-wider">
              AI/ML • AUTOMATION
            </div>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-[#0a0d1c]/80 backdrop-blur-md border border-white/[0.08] px-4 py-1.5 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.3)]">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative px-3.5 py-1.5 text-xs font-medium tracking-wide rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-gradient-to-r from-purple-600/30 via-indigo-600/30 to-cyan-500/20 border border-purple-400/40 rounded-full shadow-[0_0_15px_rgba(139,92,246,0.3)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden lg:flex items-center gap-3.5">
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-xs font-mono py-2 px-4 flex items-center gap-2"
          >
            <Download size={13} className="text-purple-400" />
            <span>Resume</span>
          </a>

          <button
            onClick={() => handleNavClick('contact')}
            className="btn-primary text-xs py-2 px-4 flex items-center gap-2"
          >
            <span>Let's Connect</span>
            <ArrowUpRight size={14} />
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2.5 text-slate-400 hover:text-white rounded-xl bg-[#0a0d1c] border border-white/[0.08]"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#070914]/98 backdrop-blur-2xl border-b border-white/[0.08] px-8 py-5 flex flex-col gap-2 overflow-hidden"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`flex items-center justify-between text-left py-3 px-4 rounded-xl text-sm font-medium ${
                  activeSection === link.id
                    ? 'text-purple-200 bg-purple-950/40 border border-purple-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-slate-500">#{link.id}</span>
              </button>
            ))}
            <div className="pt-4 mt-2 border-t border-white/[0.06] flex flex-col gap-2.5">
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full justify-center text-xs font-mono"
              >
                <Download size={14} />
                Download Resume
              </a>
              <button
                onClick={() => handleNavClick('contact')}
                className="btn-primary w-full justify-center text-xs"
              >
                Let's Connect
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
