import React from 'react';
import { Html } from '@react-three/drei';
import { BrainCircuit, Code2, Workflow, CheckCircle2, Terminal, ArrowRight } from 'lucide-react';
import { ABOUT_CARDS, PERSONAL_INFO } from '../../../data/portfolioData';

const iconMap = {
  BrainCircuit: BrainCircuit,
  Code2: Code2,
  Workflow: Workflow,
};

export default function AboutZone({ onNavigate }) {
  return (
    <group position={[0, 0, -25]}>
      {/* 3D Holographic Base Structure Header */}
      <Html
        position={[-3.6, 0.4, 0]}
        transform
        distanceFactor={4.8}
        className="w-[460px] select-none pointer-events-auto"
      >
        <div className="p-8 rounded-3xl bg-[#070a18]/85 border border-purple-500/30 backdrop-blur-xl shadow-[0_20px_70px_rgba(0,0,0,0.7)] flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 font-mono text-xs mb-4">
              <Terminal size={13} className="text-cyan-400" />
              <span>SPATIAL_AREA_02 // ABOUT</span>
            </div>

            <h2 className="font-heading font-bold text-4xl text-white mb-2">
              Who am I?
            </h2>
            <div className="font-mono text-xs text-cyan-400 mb-4 tracking-wider uppercase">
              // Student, Builder & AI Explorer
            </div>

            <p className="text-slate-200 text-sm leading-relaxed mb-6 font-normal">
              {PERSONAL_INFO.aboutParagraph}
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-2.5 text-xs text-slate-300">
                <CheckCircle2 size={15} className="text-cyan-400 mt-0.5 shrink-0" />
                <span><strong>Academic Focus:</strong> B.Tech in Artificial Intelligence & Data Science.</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-300">
                <CheckCircle2 size={15} className="text-purple-400 mt-0.5 shrink-0" />
                <span><strong>Applied Learning:</strong> Learning ML algorithms through hands-on software development.</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-300">
                <CheckCircle2 size={15} className="text-indigo-400 mt-0.5 shrink-0" />
                <span><strong>End-to-End:</strong> Integrating AI models with robust web APIs and automated pipelines.</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
            <span className="font-mono text-xs text-slate-400">NEXT: TECH_ORBIT</span>
            <button
              onClick={() => onNavigate('skills')}
              className="flex items-center gap-1.5 text-xs font-mono text-purple-300 hover:text-cyan-300 transition-colors"
            >
              <span>Explore Tech Orbit</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </Html>

      {/* 3 Floating 3D Holographic Focus Modules on Right */}
      {ABOUT_CARDS.map((card, idx) => {
        const Icon = iconMap[card.iconName] || BrainCircuit;
        const posX = 1.6 + (idx % 2) * 2.2;
        const posY = 1.4 - idx * 1.5;
        const posZ = 0.5 - idx * 0.4;

        return (
          <Html
            key={card.id}
            position={[posX, posY, posZ]}
            transform
            distanceFactor={4.8}
            className="w-[260px] select-none pointer-events-auto"
          >
            <div className="p-5 rounded-2xl bg-[#090d20]/90 border border-purple-500/40 backdrop-blur-md shadow-[0_15px_40px_rgba(0,0,0,0.6)] hover:border-cyan-400/60 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-purple-950/70 border border-purple-500/30 flex items-center justify-center text-purple-300 group-hover:text-cyan-300 group-hover:border-cyan-400/40 transition-all">
                  <Icon size={18} />
                </div>
                <span className="font-mono text-xs font-bold text-slate-400">0{idx + 1}</span>
              </div>

              <h4 className="font-heading font-bold text-base text-white mb-0.5 group-hover:text-purple-200">
                {card.title}
              </h4>
              <div className="font-mono text-[10px] text-cyan-400 mb-2">
                {card.subtitle}
              </div>

              <p className="text-slate-300 text-xs leading-relaxed mb-3 font-normal">
                {card.description}
              </p>

              <div className="pt-2.5 border-t border-white/[0.06] flex flex-wrap gap-1">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[9px] px-2 py-0.5 rounded-full bg-white/[0.04] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Html>
        );
      })}
    </group>
  );
}
