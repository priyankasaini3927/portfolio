import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, FileText, Send, Copy, Check, Sparkles, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import SectionHeader from './SectionHeader';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-32 relative z-10 border-t border-white/[0.06] overflow-hidden">
      {/* Ambient Large Finale Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-t from-purple-600/15 via-cyan-500/10 to-transparent blur-[140px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-8 relative z-10">
        <SectionHeader
          number="07"
          eyebrow="Initiate Contact"
          title="LET'S BUILD SOMETHING INTELLIGENT."
          subtitle="Have an idea, project, opportunity, or interesting problem? Feel free to reach out directly."
        />

        {/* Contact Main Card */}
        <div className="relative rounded-[36px] bg-gradient-to-br from-[#0a0d1e] via-[#060814] to-[#090e24] border border-purple-500/40 p-8 sm:p-14 shadow-[0_30px_90px_rgba(0,0,0,0.6)] backdrop-blur-2xl overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column (7 Cols) */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/70 border border-purple-500/40 text-purple-300 font-mono text-xs shadow-sm">
                <Sparkles size={14} className="text-cyan-400" />
                <span>OPEN FOR INTERNSHIPS & COLLABORATIONS</span>
              </div>

              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight">
                Ready to connect on AI, software engineering, or automation?
              </h3>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
                Whether you're looking for an enthusiastic AI/ML student developer, want to collaborate on an intelligent application, or discuss automated pipelines, I'm always open to talking.
              </p>

              {/* Direct Email Display + Copy action */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <div className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-black/50 border border-white/[0.08] font-mono text-sm text-purple-200">
                  <Mail size={16} className="text-cyan-400" />
                  <span>{PERSONAL_INFO.email}</span>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="px-5 py-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-mono text-slate-300 hover:text-white transition-all flex items-center gap-2"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-400" />
                      <span className="text-emerald-400 font-medium">Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: High-Finish Action Grid (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              
              {/* Send Email Action Button */}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group p-5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-medium flex items-center justify-between shadow-[0_0_30px_rgba(147,51,234,0.35)] transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                    <Send size={20} />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-base">Send Direct Email</div>
                    <div className="font-mono text-xs text-purple-100/90">{PERSONAL_INFO.email}</div>
                  </div>
                </div>
                <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>

              {/* GitHub Link */}
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4.5 rounded-2xl bg-[#070916]/90 hover:bg-[#0c1026] border border-white/[0.08] hover:border-purple-500/50 text-slate-200 transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-purple-400">
                    <GithubIcon size={20} />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-sm text-white">GitHub Profile</div>
                    <div className="font-mono text-xs text-slate-400">Explore open source repositories</div>
                  </div>
                </div>
                <span className="font-mono text-xs text-slate-400 group-hover:text-purple-300 group-hover:translate-x-1 transition-all">↗</span>
              </a>

              {/* LinkedIn Link */}
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4.5 rounded-2xl bg-[#070916]/90 hover:bg-[#0c1026] border border-white/[0.08] hover:border-cyan-500/50 text-slate-200 transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-cyan-400">
                    <LinkedinIcon size={20} />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-sm text-white">LinkedIn Network</div>
                    <div className="font-mono text-xs text-slate-400">Professional networking & updates</div>
                  </div>
                </div>
                <span className="font-mono text-xs text-slate-400 group-hover:text-cyan-300 group-hover:translate-x-1 transition-all">↗</span>
              </a>

              {/* Resume Download */}
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4.5 rounded-2xl bg-[#070916]/90 hover:bg-[#0c1026] border border-white/[0.08] hover:border-slate-400/50 text-slate-200 transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-slate-300">
                    <FileText size={20} />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-sm text-white">Resume Document</div>
                    <div className="font-mono text-xs text-slate-400">Download engineering CV</div>
                  </div>
                </div>
                <span className="font-mono text-xs text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all">↗</span>
              </a>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
