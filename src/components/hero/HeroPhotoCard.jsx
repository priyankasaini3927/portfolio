import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { BrainCircuit } from 'lucide-react';

export default function HeroPhotoCard() {
  const [imageError, setImageError] = useState(false);
  const wrapperRef = useRef(null);

  // Check prefers-reduced-motion
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Parallax motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 100, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Parallax tilt adjustments (max +/- 4deg)
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (e) => {
    if (reducedMotion || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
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
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[480px] lg:w-[32vw] aspect-[4/5] flex items-center justify-center select-none"
      style={{ perspective: 1400 }}
    >
      {/* Ambient Glow behind card */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full pointer-events-none -z-10"
        style={{
          background: '#7c5cff',
          opacity: 0.3,
          filter: 'blur(120px)',
        }}
      />

      {/* 3D Tilted Card Parent Container */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Animated Idle Float Wrapper */}
        <motion.div
          animate={reducedMotion ? {} : { y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={
            reducedMotion
              ? {
                  transform: 'rotateY(-14deg) rotateX(3deg) rotateZ(-5deg) skewX(-6deg)',
                  transformStyle: 'preserve-3d',
                }
              : {
                  rotateY: -14,
                  rotateX: 3,
                  rotateZ: -5,
                  skewX: -6,
                  rotateX: tiltX,
                  rotateY: tiltY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="relative w-full h-full flex items-center justify-center"
        >
          {/* ================= BACK PLATE (Purple Side Thickness) ================= */}
          <div
            className="absolute inset-0 w-full h-full rounded-[32px] translate-x-4 translate-y-3 pointer-events-none -z-10"
            style={{
              background: 'linear-gradient(135deg, #5b3df5 0%, #24136b 100%)',
              opacity: 0.9,
              boxShadow: '0 20px 60px rgba(10, 5, 40, 0.7)',
            }}
          />

          {/* ================= MAIN CARD CONTAINER ================= */}
          <div
            className="relative w-full h-full rounded-[32px] p-[3px] overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #8b6cff 0%, #5a3dff 45%, #3b5bff 75%, #efeaff 100%)',
              boxShadow:
                '0 0 80px 10px rgba(109, 74, 255, 0.45), 0 30px 80px rgba(20, 10, 80, 0.6), 0 6px 24px -2px rgba(230, 220, 255, 0.85)',
            }}
          >
            {/* Inner Photo Frame */}
            <div
              className="relative w-full h-full rounded-[28px] overflow-hidden"
              style={{
                background: 'linear-gradient(180deg, #0b0f2e 0%, #1b1466 100%)',
              }}
            >
              {/* Photo Image */}
              {!imageError ? (
                <img
                  src="/profile.jpg"
                  alt="Priyanka, AI/ML Engineer"
                  fetchPriority="high"
                  loading="eager"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-top filter contrast-[1.05] saturate-[1.05]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#0b0f2e] text-white p-6">
                  <div className="w-24 h-24 rounded-full bg-[#7c5cff]/20 border border-[#7c5cff]/40 flex items-center justify-center text-3xl font-bold mb-3">
                    P
                  </div>
                  <div className="font-bold text-xl">Priyanka</div>
                  <div className="text-sm text-[#b4bbd8]">AI/ML Engineer</div>
                </div>
              )}

              {/* Overlays matching reference */}
              {/* Bottom Gradient overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 45%, rgba(60, 40, 200, 0.45) 100%)',
                }}
              />
              {/* Radial violet wash from bottom-left */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at bottom left, rgba(124, 92, 255, 0.45) 0%, transparent 60%)',
                }}
              />
            </div>
          </div>

          {/* ================= FLOATING CHIP A (Top-Left) ================= */}
          <motion.div
            animate={reducedMotion ? {} : { y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="absolute top-[12%] -left-[22%] sm:-left-[24%] z-20 flex items-center gap-3.5 px-4 py-3 rounded-2xl pointer-events-auto"
            style={{
              background: 'rgba(20, 20, 60, 0.55)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(139, 120, 255, 0.45)',
              boxShadow: '0 0 30px rgba(99, 70, 255, 0.35)',
            }}
          >
            
          </motion.div>

          {/* ================= FLOATING CHIP B (Right Mid-Low) ================= */}
          <motion.div
            animate={reducedMotion ? {} : { y: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[38%] -right-[16%] sm:-right-[20%] z-20 px-4 py-3.5 rounded-2xl font-mono text-[13px] leading-relaxed tracking-wider pointer-events-auto"
            style={{
              background: 'rgba(10, 14, 40, 0.6)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(120, 130, 255, 0.3)',
              boxShadow: '0 0 25px rgba(99, 70, 255, 0.25)',
            }}
          >
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
