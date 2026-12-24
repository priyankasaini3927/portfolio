import React from 'react';
import { Html } from '@react-three/drei';
import { Play, Sparkles, CheckCircle2, Cpu } from 'lucide-react';
import { GithubIcon } from '../../Icons';
import { PROJECTS } from '../../../data/portfolioData';

export default function ProjectsZone({ onNavigate }) {
  const featured = PROJECTS.find((p) => p.featured);
  const secondary = PROJECTS.filter((p) => !p.featured);

  return (
    <group position={[0, 0, -75]}>
      {/* Zone Header Floating Label */}
      <Html position={[0, 3.2, 0]} center transform distanceFactor={5}>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#080b1e]/90 border border-purple-500/40 text-purple-300 font-mono text-xs shadow-[0_0_20px_rgba(139,92,246,0.4)] backdrop-blur-xl">
          <Sparkles size={14} className="text-cyan-400" />
          <span>SPATIAL_AREA_04 // 3D PROJECT GALLERY</span>
        </div>
      </Html>

      {/* 1. Primary Featured Project (Smart Complaint Analyzer - Center, Z: 0.5) */}
      {featured && (
        <Html
          position={[0, 0, 0.5]}
          center
          transform
          distanceFactor={4.6}
          className="w-[840px] select-none pointer-events-auto"
        >
          <div className="rounded-[32px] bg-[#070a16]/95 border border-purple-500/50 p-8 shadow-[0_30px_90px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
            <div className="grid grid-cols-12 gap-8 items-stretch">
              
              {/* Left Column (7 Cols) */}
              <div className="col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-xs text-purple-300 bg-purple-950/70 border border-purple-500/30 px-3 py-0.5 rounded-full">
                      {featured.badge}
                    </span>
                    <span className="font-mono text-xs text-slate-400">PROJECT #{featured.number}</span>
                  </div>

                  <h3 className="text-3xl font-heading font-bold text-white mb-1.5">
                    {featured.title}
                  </h3>
                  <div className="text-cyan-300 font-mono text-xs mb-4">
                    {featured.tagline}
                  </div>

                  <p className="text-slate-300 text-xs leading-relaxed mb-5 font-normal">
                    {featured.description}
                  </p>

                  <div className="space-y-1.5 mb-5 bg-[#04060e]/80 border border-white/[0.05] rounded-xl p-3.5">
                    {featured.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 size={13} className="text-purple-400 mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {featured.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/[0.08]">
                  <a href={featured.githubUrl} className="btn-secondary text-xs py-2 px-4">
                    <GithubIcon size={14} />
                    <span>View Repository</span>
                  </a>
                  <a href={featured.liveDemoUrl} className="btn-primary text-xs py-2 px-4">
                    <Play size={12} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive System Architecture Schema (5 Cols) */}
              <div className="col-span-5 bg-[#04060d]/90 border border-white/[0.06] rounded-2xl p-4 flex flex-col justify-center">
                <div className="font-mono text-[10px] text-purple-300 font-bold uppercase tracking-wider mb-3 flex items-center justify-between">
                  <span>Pipeline Flow</span>
                  <span className="text-cyan-400">FastAPI • Scikit-learn</span>
                </div>
                <div className="space-y-2 font-mono text-xs">
                  {featured.previewArchitecture.map((step, idx) => (
                    <div
                      key={step.label}
                      className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-center justify-between text-[11px]"
                    >
                      <span className="text-slate-300 font-medium">0{idx + 1}. {step.label}</span>
                      <span className="text-slate-400 text-[10px]">{step.detail}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-2.5 rounded-xl bg-purple-950/20 border border-purple-500/20 font-mono text-[10px] text-emerald-400 flex items-center justify-between">
                  <span>Classification Pipeline</span>
                  <span>Verified Architecture</span>
                </div>
              </div>

            </div>
          </div>
        </Html>
      )}

      {/* 2. Secondary Project: DeployHub (Left/Rear, Position: [-5.2, -1.8, -1.5]) */}
      {secondary[0] && (
        <Html
          position={[-5.2, -1.8, -1.5]}
          transform
          distanceFactor={4.8}
          className="w-[380px] select-none pointer-events-auto"
        >
          <div className="p-6 rounded-3xl bg-[#080c1e]/90 border border-purple-500/30 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] text-cyan-300 bg-cyan-950/60 px-2.5 py-0.5 rounded-full border border-cyan-500/30">
                {secondary[0].badge}
              </span>
              <span className="font-mono text-[10px] text-slate-400">PROJECT #{secondary[0].number}</span>
            </div>
            <h4 className="text-xl font-heading font-bold text-white mb-1">{secondary[0].title}</h4>
            <div className="text-cyan-400 font-mono text-xs mb-3">{secondary[0].tagline}</div>
            <p className="text-slate-300 text-xs leading-relaxed mb-4">{secondary[0].description}</p>
            <div className="flex flex-wrap gap-1 mb-4">
              {secondary[0].technologies.map((t) => (
                <span key={t} className="px-2 py-0.5 rounded bg-white/[0.03] text-[10px] font-mono text-slate-300">
                  {t}
                </span>
              ))}
            </div>
            <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
              <a href={secondary[0].githubUrl} className="btn-secondary text-[11px] py-1.5 px-3">
                <GithubIcon size={12} /> Code
              </a>
              <a href={secondary[0].liveDemoUrl} className="btn-primary text-[11px] py-1.5 px-3">
                <Play size={10} /> Demo
              </a>
            </div>
          </div>
        </Html>
      )}

      {/* 3. Secondary Project: QR Code Generator (Right/Rear, Position: [5.2, -1.8, -1.5]) */}
      {secondary[1] && (
        <Html
          position={[5.2, -1.8, -1.5]}
          transform
          distanceFactor={4.8}
          className="w-[380px] select-none pointer-events-auto"
        >
          <div className="p-6 rounded-3xl bg-[#080c1e]/90 border border-purple-500/30 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] text-purple-300 bg-purple-950/60 px-2.5 py-0.5 rounded-full border border-purple-500/30">
                {secondary[1].badge}
              </span>
              <span className="font-mono text-[10px] text-slate-400">PROJECT #{secondary[1].number}</span>
            </div>
            <h4 className="text-xl font-heading font-bold text-white mb-1">{secondary[1].title}</h4>
            <div className="text-purple-300 font-mono text-xs mb-3">{secondary[1].tagline}</div>
            <p className="text-slate-300 text-xs leading-relaxed mb-4">{secondary[1].description}</p>
            <div className="flex flex-wrap gap-1 mb-4">
              {secondary[1].technologies.map((t) => (
                <span key={t} className="px-2 py-0.5 rounded bg-white/[0.03] text-[10px] font-mono text-slate-300">
                  {t}
                </span>
              ))}
            </div>
            <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
              <a href={secondary[1].githubUrl} className="btn-secondary text-[11px] py-1.5 px-3">
                <GithubIcon size={12} /> Code
              </a>
              <a href={secondary[1].liveDemoUrl} className="btn-primary text-[11px] py-1.5 px-3">
                <Play size={10} /> Demo
              </a>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
