import React, { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Ring, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { Code2, BrainCircuit, Layers3, Database, Cloud, Workflow, Sparkles, Cpu } from 'lucide-react';
import { TECH_STACK } from '../../../data/portfolioData';

export default function TechOrbitZone({ onNavigate }) {
  const [selectedTech, setSelectedTech] = useState(null);
  const orbitGroupRef = useRef();

  useFrame((state, delta) => {
    if (orbitGroupRef.current) {
      orbitGroupRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group position={[0, 0, -50]}>
      {/* 1. Header Information Panel */}
      <Html
        position={[-3.8, 1.8, 0]}
        transform
        distanceFactor={4.8}
        className="w-[480px] select-none pointer-events-auto"
      >
        <div className="p-7 rounded-3xl bg-[#070918]/85 border border-purple-500/30 backdrop-blur-xl shadow-[0_20px_70px_rgba(0,0,0,0.7)]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-mono text-xs mb-3">
            <Cpu size={13} />
            <span>SPATIAL_AREA_03 // TECH ORBIT</span>
          </div>

          <h2 className="font-heading font-bold text-3xl text-white mb-2">
            3D Technology Matrix
          </h2>
          <p className="text-slate-300 text-xs leading-relaxed mb-4">
            An interactive orbital system of the programming languages, AI/ML tools, frameworks, and deployment workflows I actively use.
          </p>

          {/* Active Tooltip / Inspector */}
          {selectedTech ? (
            <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-500/40 font-mono text-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="text-white font-bold">{selectedTech.name}</span>
                <span className="text-cyan-300 text-[10px]">{selectedTech.category}</span>
              </div>
              <div className="text-slate-300 text-[11px]">{selectedTech.description}</div>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] font-mono text-xs text-slate-400">
              💡 Hover or click any technology node in the 3D space to inspect details.
            </div>
          )}
        </div>
      </Html>

      {/* 2. Central AI/ML Nexus Sphere */}
      <group position={[1.5, 0, 0]}>
        <Sphere args={[0.9, 32, 32]}>
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#7c3aed"
            emissiveIntensity={1.8}
            roughness={0.2}
          />
        </Sphere>
        <Ring args={[1.3, 1.35, 64]} rotation={[Math.PI / 2, 0, 0]}>
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.4} side={THREE.DoubleSide} />
        </Ring>

        <Html position={[0, 0, 1.1]} center distanceFactor={6}>
          <div className="px-3 py-1 rounded-full bg-[#050711]/90 border border-purple-400 text-xs font-mono font-bold text-white shadow-[0_0_15px_rgba(139,92,246,0.6)] whitespace-nowrap select-none">
            AI / ML NEXUS
          </div>
        </Html>
      </group>

      {/* 3. Floating 3D Category Clusters */}
      <div className="space-y-4">
        {TECH_STACK.map((cat, catIdx) => {
          const angle = (catIdx / TECH_STACK.length) * Math.PI * 2;
          const radius = 3.6;
          const posX = 1.5 + Math.cos(angle) * radius;
          const posY = Math.sin(angle) * 2.2;
          const posZ = Math.sin(angle) * 1.5;

          return (
            <Html
              key={cat.category}
              position={[posX, posY, posZ]}
              transform
              distanceFactor={4.8}
              className="w-[200px] select-none pointer-events-auto"
            >
              <div className="p-3.5 rounded-2xl bg-[#090d22]/90 border border-purple-500/30 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-cyan-400/50 transition-all">
                <div className="font-heading font-bold text-xs text-white mb-2 flex items-center justify-between">
                  <span>{cat.category}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                </div>
                <div className="flex flex-wrap gap-1">
                  {cat.skills.map((skill) => (
                    <button
                      key={skill.name}
                      onMouseEnter={() =>
                        setSelectedTech({
                          name: skill.name,
                          category: cat.category,
                          description: cat.description,
                        })
                      }
                      className="px-2 py-0.5 rounded-lg bg-white/[0.04] hover:bg-purple-950/60 border border-white/[0.06] hover:border-purple-400/50 text-[10px] font-mono text-slate-200 transition-colors"
                    >
                      {skill.name}
                    </button>
                  ))}
                </div>
              </div>
            </Html>
          );
        })}
      </div>
    </group>
  );
}
