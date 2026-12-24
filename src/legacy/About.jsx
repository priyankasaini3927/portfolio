import React from 'react';
import { motion } from 'motion/react';
import { BrainCircuit, Code2, Workflow, ArrowRight, CheckCircle2, Terminal, Sparkles, Layers } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ABOUT_CARDS, PERSONAL_INFO } from '../data/portfolioData';

const iconMap = {
  BrainCircuit: BrainCircuit,
  Code2: Code2,
  Workflow: Workflow,
};

export default function About({ onNavigate }) {
  return (
    <section id="about" className="py-28 relative z-10 border-t border-white/[0.06] bg-gradient-to-b from-transparent via-[#070914]/40 to-transparent">
      <div className="max-w-[1440px] mx-auto px-8">
        <SectionHeader
          number="01"
          eyebrow="Who am I?"
          title="About Me"
          subtitle="An aspiring engineer bridging machine learning models, modern web technologies, and intelligent workflow automation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Editorial Summary Box (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 surface-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 font-mono text-xs mb-6">
                <Terminal size={14} className="text-cyan-400" />
                <span>ENGINEERING_STUDENT_PROFILE</span>
              </div>

              <h3 className="text-2xl font-heading font-bold text-white mb-4 leading-snug">
                Learning by Building Real Systems & AI Workflows
              </h3>

              <p className="text-slate-300 text-base leading-relaxed mb-6 font-normal">
                {PERSONAL_INFO.aboutParagraph}
              </p>

              <div className="space-y-3.5 mb-8">
                <div className="flex items-start gap-3 text-sm text-slate-300">
                  <CheckCircle2 size={16} className="text-cyan-400 mt-0.5 shrink-0" />
                  <span><strong>Student & Builder:</strong> Pursuing B.Tech in Artificial Intelligence & Data Science.</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-slate-300">
                  <CheckCircle2 size={16} className="text-purple-400 mt-0.5 shrink-0" />
                  <span><strong>Hands-on AI/ML:</strong> Learning machine learning concepts through real-world software integration.</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-slate-300">
                  <CheckCircle2 size={16} className="text-indigo-400 mt-0.5 shrink-0" />
                  <span><strong>End-to-End Mindset:</strong> Connecting ML models with APIs, databases, UI, and automated pipelines.</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between">
              <span className="font-mono text-xs text-slate-400">STATUS: ACTIVE LEARNER</span>
              <button
                onClick={() => onNavigate('projects')}
                className="group flex items-center gap-2 text-xs font-mono text-purple-300 hover:text-cyan-300 transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: 3 Distinct Interactive Pillars (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-5">
            {ABOUT_CARDS.map((card, idx) => {
              const Icon = iconMap[card.iconName] || BrainCircuit;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  whileHover={{ y: -6 }}
                  className="surface-card rounded-3xl p-7 flex flex-col justify-between group"
                >
                  <div>
                    {/* Top Index & Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-950/70 to-[#0c1024] border border-purple-500/30 flex items-center justify-center text-purple-300 group-hover:border-cyan-400/50 group-hover:text-cyan-300 transition-all shadow-[0_0_15px_rgba(139,92,246,0.15)]">
                        <Icon size={22} />
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-400 group-hover:text-purple-400 transition-colors">
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Card Title & Subtitle */}
                    <h4 className="text-xl font-heading font-bold text-white mb-1 group-hover:text-purple-200 transition-colors">
                      {card.title}
                    </h4>
                    <div className="font-mono text-xs text-cyan-400 mb-3.5">
                      {card.subtitle}
                    </div>

                    {/* Description */}
                    <p className="text-slate-400 text-xs leading-relaxed mb-6 font-normal">
                      {card.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-slate-300 group-hover:border-purple-500/40 group-hover:text-purple-200 transition-all"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
