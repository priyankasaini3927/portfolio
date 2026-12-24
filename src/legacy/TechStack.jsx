import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, BrainCircuit, Layers3, Database, Cloud, Workflow, Sparkles, Cpu } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { TECH_STACK } from '../data/portfolioData';

const iconMap = {
  Code2: Code2,
  BrainCircuit: BrainCircuit,
  Layers3: Layers3,
  Database: Database,
  Cloud: Cloud,
  Workflow: Workflow,
};

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <section id="skills" className="py-28 relative z-10 border-t border-white/[0.06]">
      <div className="max-w-[1440px] mx-auto px-8">
        <SectionHeader
          number="02"
          eyebrow="What I Work With"
          title="Tech Stack & Tools"
          subtitle="A categorized ecosystem of programming languages, AI/ML libraries, web frameworks, and automation workflows I work with."
        />

        {/* Core Architecture Highlight Strip */}
        <div className="mb-10 p-5 rounded-2xl bg-[#090d1e]/70 border border-purple-500/25 flex flex-wrap items-center justify-between gap-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-300">
              <Cpu size={18} />
            </div>
            <div>
              <div className="text-white font-heading font-bold text-sm">Engineering Stack Focus</div>
              <div className="text-slate-400 font-mono text-xs">AI/ML Models → Web API Services → Automated Deployment</div>
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-cyan-300 bg-cyan-950/40 border border-cyan-500/30 px-3 py-1.5 rounded-full">
            <Sparkles size={13} />
            <span>Hands-on Project Experience</span>
          </div>
        </div>

        {/* Skill Category Grid (3 cols on desktop 1440x900) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_STACK.map((cat, idx) => {
            const Icon = iconMap[cat.iconName] || Code2;
            const isHovered = activeCategory === cat.category;

            return (
              <motion.div
                key={cat.category}
                onMouseEnter={() => setActiveCategory(cat.category)}
                onMouseLeave={() => setActiveCategory(null)}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                className={`surface-card rounded-3xl p-7 flex flex-col justify-between ${
                  isHovered ? 'border-purple-500/50 shadow-[0_20px_50px_rgba(139,92,246,0.18)]' : ''
                }`}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-950/70 to-[#0c1024] border border-purple-500/30 flex items-center justify-center text-purple-300 shadow-sm">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-lg text-white">
                          {cat.category}
                        </h4>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-slate-400 bg-white/[0.04] px-2.5 py-0.5 rounded-full border border-white/[0.06]">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 text-xs leading-relaxed mb-6 font-normal min-h-[34px]">
                    {cat.description}
                  </p>

                  {/* Skill Badges */}
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group/pill flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] hover:bg-purple-950/40 border border-white/[0.08] hover:border-purple-500/40 transition-all duration-200"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80 group-hover/pill:bg-cyan-300 shadow-[0_0_6px_rgba(6,182,212,0.6)]"></span>
                        <span className="text-xs font-mono font-medium text-slate-200 group-hover/pill:text-white">
                          {skill.name}
                        </span>
                        {skill.highlight && (
                          <span className="text-[10px] font-mono text-slate-400 group-hover/pill:text-purple-300">
                            ({skill.highlight})
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Micro Category Footer */}
                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Actively Used
                  </span>
                  <span className="text-slate-400">{cat.skills.length} Technologies</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
