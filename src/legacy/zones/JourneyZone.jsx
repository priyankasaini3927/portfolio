import React from 'react';
import { Html } from '@react-three/drei';
import { Sparkles, CircleDot, Milestone, ArrowRight } from 'lucide-react';
import { JOURNEY_TIMELINE } from '../../../data/portfolioData';

export default function JourneyZone({ onNavigate }) {
  return (
    <group position={[0, 0, -100]}>
      {/* Zone Header Floating Label */}
      <Html position={[0, 3.2, 0]} center transform distanceFactor={5}>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#080b1e]/90 border border-purple-500/40 text-purple-300 font-mono text-xs shadow-[0_0_20px_rgba(139,92,246,0.4)] backdrop-blur-xl">
          <Milestone size={14} className="text-cyan-400" />
          <span>SPATIAL_AREA_05 // 3D TRAJECTORY</span>
        </div>
      </Html>

      {/* 4 Milestones placed along a spatial path */}
      <div className="space-y-4">
        {JOURNEY_TIMELINE.map((item, idx) => {
          const posX = -4.8 + idx * 3.2;
          const posY = (idx % 2 === 0 ? 0.6 : -0.8);
          const posZ = (idx % 2 === 0 ? 0.2 : -0.4);

          return (
            <Html
              key={idx}
              position={[posX, posY, posZ]}
              transform
              distanceFactor={4.8}
              className="w-[280px] select-none pointer-events-auto"
            >
              <div className="p-6 rounded-3xl bg-[#080c1e]/90 border border-purple-500/30 backdrop-blur-md shadow-[0_15px_45px_rgba(0,0,0,0.6)] hover:border-cyan-400/50 transition-all group">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-cyan-300 bg-cyan-950/70 border border-cyan-500/30 px-2.5 py-0.5 rounded-lg">
                    {item.year}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">STAGE_0{idx + 1}</span>
                </div>

                <h4 className="text-lg font-heading font-bold text-white mb-1 group-hover:text-purple-200">
                  {item.title}
                </h4>
                <div className="text-purple-300 font-mono text-[11px] mb-3">
                  {item.subtitle}
                </div>

                <p className="text-slate-300 text-xs leading-relaxed font-normal">
                  {item.description}
                </p>

                <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between font-mono text-[10px] text-slate-400">
                  <span>ACTIVATED NODE</span>
                  <CircleDot size={12} className="text-cyan-400" />
                </div>
              </div>
            </Html>
          );
        })}
      </div>
    </group>
  );
}
