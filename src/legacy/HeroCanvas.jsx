import React, { useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import HeroNeuralCore from './HeroNeuralCore';

export default function HeroCanvas() {
  const mouse = useRef({ x: 0, y: 0 });
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    // Check WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setHasWebGL(false);
    } catch (e) {
      setHasWebGL(false);
    }

    const handleMouseMove = (e) => {
      // Normalized coordinates (-1 to 1)
      mouse.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!hasWebGL) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-64 h-64 rounded-full border border-purple-500/30 bg-purple-950/20 shadow-[0_0_50px_rgba(139,92,246,0.3)] flex items-center justify-center">
          <div className="text-purple-300 font-mono text-xs">AI NEURAL CORE</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ pointerEvents: 'none' }}
      >
        {/* Lights */}
        <ambientLight intensity={0.6} />
        
        {/* Violet Key Light */}
        <pointLight position={[3, 3, 4]} intensity={2.2} color="#8b5cf6" distance={10} />
        
        {/* Electric Blue Fill Light */}
        <pointLight position={[-3, -2, 2]} intensity={1.8} color="#06b6d4" distance={8} />
        
        {/* Cyan Rim Light */}
        <directionalLight position={[0, 4, -3]} intensity={1.2} color="#38bdf8" />

        {/* 3D AI Neural Core */}
        <HeroNeuralCore mouse={mouse} />
      </Canvas>
    </div>
  );
}
