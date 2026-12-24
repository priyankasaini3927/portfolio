import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { BrainCircuit, Sparkles } from 'lucide-react';

export default function HeroPortrait3D() {
  const [imageError, setImageError] = useState(false);
  const cardRef = useRef(null);

  // Mouse tracking for high-performance 3D parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for silky luxury feel
  const springConfig = { damping: 25, stiffness: 120, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Rotations & Parallax offsets
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  
  // Layer parallax depths
  const slabX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const slabY = useTransform(smoothY, [-0.5, 0.5], [18, -18]);
  
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);

  const tagX = useTransform(smoothX, [-0.5, 0.5], [20, -20]);
  const tagY = useTransform(smoothY, [-0.5, 0.5], [15, -15]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[480px] lg:max-w-[540px] aspect-[4/4.8] flex items-center justify-center select-none"
      style={{ perspective: 1200 }}
    >
      {/* 1. Background Ambient Radial Glow */}
      <div className="absolute inset-0 -z-20 pointer-events-none flex items-center justify-center">
        <div className="w-[380px] h-[380px] rounded-full bg-gradient-to-tr from-purple-600/25 via-indigo-500/20 to-cyan-400/20 blur-[90px] animate-pulse opacity-70" />
      </div>

      {/* 2. Master 3D Tilted Container */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* ================= LAYER 1: Large Offset Purple / Indigo Slab ================= */}
        <motion.div
          style={{
            x: slabX,
            y: slabY,
            translateZ: -35,
          }}
          className="absolute w-[82%] h-[88%] rounded-[40px] bg-gradient-to-br from-indigo-950/80 via-purple-900/60 to-indigo-900/40 border border-purple-500/25 shadow-[0_30px_90px_rgba(0,0,0,0.8),0_0_50px_rgba(139,92,246,0.25)] backdrop-blur-2xl -rotate-[5.5deg] translate-x-4 -translate-y-2 pointer-events-none overflow-hidden"
        >
          {/* Subtle internal atmospheric streak */}
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-purple-400/10 via-transparent to-transparent opacity-60" />
          <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-purple-500/20 blur-3xl" />
        </motion.div>

        {/* ================= LAYER 2: Luminous Frame & Portrait Card ================= */}
        <motion.div
          style={{
            translateZ: 10,
          }}
          className="relative w-[78%] h-[84%] rounded-[36px] p-[1.5px] bg-gradient-to-br from-white/20 via-purple-400/30 to-cyan-400/70 shadow-[0_25px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(125,211,252,0.2)] -rotate-[2deg] overflow-hidden"
        >
          {/* Frosted Glass Shell */}
          <div className="relative w-full h-full rounded-[35px] bg-[#090b12]/90 backdrop-blur-3xl overflow-hidden flex flex-col justify-end">
            
            {/* The Professional Photo */}
            <div className="absolute inset-0 w-full h-full">
              {!imageError ? (
                <img
                  src="/profile.jpg"
                  alt="Priyanka - AI/ML Engineer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-top scale-[1.03] transition-transform duration-700 ease-out"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#111420] to-[#090b12] text-center p-6">
                  <div className="w-24 h-24 rounded-full bg-purple-500/15 border border-purple-400/30 flex items-center justify-center mb-3 text-3xl font-heading font-medium text-white shadow-[0_0_30px_rgba(167,139,250,0.3)]">
                    P
                  </div>
                  <div className="font-heading font-medium text-lg text-white">Priyanka</div>
                  <div className="text-xs text-purple-300 font-normal mt-1">AI/ML & Automation Engineer</div>
                </div>
              )}
            </div>

            {/* Soft Bottom & Edge Vignette / Reflection */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#07080c] via-[#07080c]/20 to-transparent opacity-60 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-transparent to-cyan-400/10 pointer-events-none" />

            {/* Bottom Subtle Glass Tagline inside frame */}
            <div className="relative z-10 p-5 pb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-[11px] font-medium tracking-wide text-slate-200">
                  AI & Data Science
                </span>
              </div>
              <span className="text-[11px] text-purple-300/90 font-normal">
                B.Tech '26
              </span>
            </div>

            {/* Curved Luminous Bottom-Right Edge Highlight (Matching Reference) */}
            <div className="absolute -bottom-1 -right-1 w-36 h-36 rounded-full bg-gradient-to-tl from-cyan-400/50 via-purple-400/30 to-transparent blur-md pointer-events-none" />
          </div>
        </motion.div>

        {/* ================= LAYER 3: Floating AI/ML/Automation Badge (Top-Left) ================= */}
        <motion.div
          style={{
            x: badgeX,
            y: badgeY,
            translateZ: 50,
          }}
          className="absolute -top-3 -left-2 sm:-left-6 z-30 flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-[#0e111a]/85 border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.7),0_0_25px_rgba(167,139,250,0.2)] backdrop-blur-2xl"
        >
          <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <BrainCircuit size={18} className="text-purple-300" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[11px] font-heading font-semibold text-white leading-tight tracking-wide">
              AI
            </span>
            <span className="text-[10px] font-medium text-slate-300 leading-tight">
              ML
            </span>
            <span className="text-[9px] font-normal text-purple-300/90 leading-tight">
              Automation
            </span>
          </div>
        </motion.div>

        {/* ================= LAYER 4: Floating Code Structure Tag (Right Side) ================= */}
        <motion.div
          style={{
            x: tagX,
            y: tagY,
            translateZ: 40,
          }}
          className="absolute -bottom-2 -right-2 sm:-right-6 z-30 px-4 py-3 rounded-2xl bg-[#0e111a]/85 border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.7),0_0_20px_rgba(125,211,252,0.15)] backdrop-blur-2xl font-mono text-[11px] text-slate-300"
        >
          <div className="text-slate-500 text-[10px]">&lt;</div>
          <div className="pl-2 space-y-0.5">
            <div className="text-purple-300 font-medium">Build</div>
            <div className="text-indigo-200 font-medium">Train</div>
            <div className="text-cyan-300 font-medium">Deploy</div>
            <div className="text-slate-300 font-medium">Automate</div>
          </div>
          <div className="text-slate-500 text-[10px]">/&gt;</div>
        </motion.div>
      </motion.div>
    </div>
  );
}
