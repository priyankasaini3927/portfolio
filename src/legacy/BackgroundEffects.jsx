import React, { useEffect, useState } from 'react';

export default function BackgroundEffects() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle fine tech grid */}
      <div 
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)'
        }}
      />

      {/* Ambient background orbs */}
      <div className="absolute top-[10%] left-[15%] w-[450px] h-[450px] rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="absolute top-[45%] right-[10%] w-[500px] h-[500px] rounded-full bg-blue-600/8 blur-[140px]" />
      <div className="absolute bottom-[10%] left-[25%] w-[400px] h-[400px] rounded-full bg-cyan-500/8 blur-[130px]" />

      {/* Mouse cursor follow glow (subtle) */}
      <div 
        className="absolute w-[380px] h-[380px] rounded-full bg-gradient-to-r from-purple-500/8 to-cyan-500/8 blur-[90px] transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePos.x - 190}px, ${mousePos.y - 190}px)`
        }}
      />
    </div>
  );
}
