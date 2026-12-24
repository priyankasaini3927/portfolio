import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Users, Database, CheckCircle2, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ACHIEVEMENTS } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="py-28 relative z-10 border-t border-white/[0.06]">
      <div className="max-w-[1440px] mx-auto px-8">
        <SectionHeader
          number="05"
          eyebrow="Recognition & Roles"
          title="Achievements & Leadership"
          subtitle="Real leadership contributions in student entrepreneurship cells and verified technical skill certifications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -5 }}
              className="surface-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between group"
            >
              <div>
                {/* Header with Icon and Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-purple-950/80 to-[#0c1024] border border-purple-500/30 flex items-center justify-center text-purple-300 group-hover:border-cyan-400/50 group-hover:text-cyan-300 transition-all shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                    {item.id === 'ecell' ? <Users size={24} /> : <Database size={24} />}
                  </div>
                  <span className="font-mono text-xs text-cyan-300 bg-cyan-950/60 border border-cyan-500/30 px-3.5 py-1 rounded-full">
                    {item.badge}
                  </span>
                </div>

                {/* Organization & Title */}
                <div className="font-mono text-xs text-purple-400 uppercase tracking-widest mb-1.5 font-medium">
                  {item.organization}
                </div>
                <h4 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
                  {item.title}
                </h4>
                <div className="text-slate-400 text-xs font-mono mb-5">
                  {item.category}
                </div>

                {/* Description */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                  {item.description}
                </p>
              </div>

              {/* Verification Footer */}
              <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between font-mono text-xs text-slate-400">
                <span className="flex items-center gap-2 text-emerald-400 font-medium">
                  <CheckCircle2 size={15} />
                  Verified Milestone
                </span>
                <span className="text-slate-400">RECORD_0{idx + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
