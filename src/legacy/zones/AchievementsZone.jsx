import React from 'react';
import { Html } from '@react-three/drei';
import { Award, Users, Database, CheckCircle2, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS } from '../../../data/portfolioData';

export default function AchievementsZone({ onNavigate }) {
  return (
    <group position={[0, 0, -125]}>
      {/* Zone Header Floating Label */}
      <Html position={[0, 3.2, 0]} center transform distanceFactor={5}>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#080b1e]/90 border border-purple-500/40 text-purple-300 font-mono text-xs shadow-[0_0_20px_rgba(139,92,246,0.4)] backdrop-blur-xl">
          <Award size={14} className="text-cyan-400" />
          <span>SPATIAL_AREA_06 // HOLOGRAPHIC CREDENTIALS</span>
        </div>
      </Html>

      {/* 2 Floating Credential Cards (Left and Right) */}
      {ACHIEVEMENTS.map((item, idx) => {
        const posX = idx === 0 ? -2.8 : 2.8;

        return (
          <Html
            key={item.id}
            position={[posX, 0, 0]}
            transform
            distanceFactor={4.8}
            className="w-[360px] select-none pointer-events-auto"
          >
            <div className="p-8 rounded-3xl bg-[#080c1e]/90 border border-purple-500/40 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.7)] hover:border-cyan-400/60 transition-all group">
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-purple-950/70 border border-purple-500/30 flex items-center justify-center text-purple-300 group-hover:text-cyan-300 group-hover:border-cyan-400/40 transition-all">
                  {item.id === 'ecell' ? <Users size={22} /> : <Database size={22} />}
                </div>
                <span className="font-mono text-xs text-cyan-300 bg-cyan-950/70 border border-cyan-500/30 px-3 py-1 rounded-full">
                  {item.badge}
                </span>
              </div>

              <div className="font-mono text-xs text-purple-400 uppercase tracking-wider mb-1">
                {item.organization}
              </div>
              <h4 className="text-2xl font-heading font-bold text-white mb-1.5 group-hover:text-purple-200">
                {item.title}
              </h4>
              <div className="text-slate-400 text-xs font-mono mb-4">
                {item.category}
              </div>

              <p className="text-slate-300 text-xs leading-relaxed mb-6 font-normal">
                {item.description}
              </p>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <CheckCircle2 size={14} /> Verified Record
                </span>
                <span>RECORD_0{idx + 1}</span>
              </div>
            </div>
          </Html>
        );
      })}
    </group>
  );
}
