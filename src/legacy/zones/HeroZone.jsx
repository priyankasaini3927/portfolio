import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Sphere, Ring } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowUpRight, Send, FileText, Sparkles, BrainCircuit, Cpu } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../Icons';
import { PERSONAL_INFO } from '../../../data/portfolioData';

const FLOATING_LABELS = [
  { text: 'AI', position: [1.8, 1.2, 0.4] },
  { text: 'ML', position: [-1.9, 0.8, -0.5] },
  { text: 'AUTOMATION', position: [0.2, -1.9, 1.2] },
  { text: 'DATA', position: [-1.4, -1.3, -1.0] },
  { text: 'BUILD', position: [1.6, -1.0, -0.8] },
  { text: 'TRAIN', position: [-0.5, 1.9, 0.9] },
  { text: 'DEPLOY', position: [1.2, 1.8, -0.6] },
];

export default function HeroZone({ onNavigate, mouse }) {
  const groupRef = useRef();
  const innerCoreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const [imageError, setImageError] = useState(false);

  // Generate neural nodes & connecting lines for the central AI Core
  const { nodePositions, linePositions } = useMemo(() => {
    const nodes = [];
    const count = 30;
    const radius = 1.7;

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);
      nodes.push(new THREE.Vector3(x, y, z));
    }

    const lines = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].distanceTo(nodes[j]);
        if (dist < 1.4) {
          lines.push(nodes[i]);
          lines.push(nodes[j]);
        }
      }
    }

    return { nodePositions: nodes, linePositions: lines };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetRotX = mouse.current.y * 0.15;
      const targetRotY = mouse.current.x * 0.2 + t * 0.06;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);
    }

    if (innerCoreRef.current) {
      const scale = 1 + Math.sin(t * 2) * 0.05;
      innerCoreRef.current.scale.set(scale, scale, scale);
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.22;
    if (ring2Ref.current) ring2Ref.current.rotation.x += delta * 0.16;
    if (ring3Ref.current) ring3Ref.current.rotation.y += delta * 0.12;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* 1. Left 3D HTML Content Panel */}
      <Html
        position={[-3.6, 0.2, 0.5]}
        transform
        distanceFactor={4.8}
        className="w-[520px] select-none pointer-events-auto"
      >
        <div className="p-8 rounded-3xl bg-[#060814]/85 border border-purple-500/30 backdrop-blur-xl shadow-[0_20px_70px_rgba(0,0,0,0.7)] flex flex-col items-start text-left">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            <span>{PERSONAL_INFO.tagline}</span>
          </div>

          <div className="font-mono text-xs text-purple-400 font-semibold tracking-widest uppercase mb-2">
            // 3D AI WORLD // AREA 01
          </div>

          {/* Heading */}
          <h1 className="font-heading font-bold text-5xl text-white tracking-tight leading-[1.05] mb-3">
            HI, I'M <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-indigo-200 to-cyan-300">
              {PERSONAL_INFO.name.toUpperCase()}
            </span>
          </h1>

          {/* Role */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-heading font-bold text-white">
              {PERSONAL_INFO.primaryRole}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span className="font-mono text-xs text-slate-300 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
              {PERSONAL_INFO.secondaryRole}
            </span>
          </div>

          {/* Description */}
          <p className="text-slate-300 text-sm leading-relaxed mb-6 font-normal">
            {PERSONAL_INFO.heroDescription}
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => onNavigate('projects')}
              className="btn-primary text-xs py-2.5 px-5"
            >
              <span>Explore Projects</span>
              <ArrowUpRight size={15} />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="btn-secondary text-xs py-2.5 px-5"
            >
              <Send size={14} className="text-cyan-400" />
              <span>Let's Connect</span>
            </button>
          </div>

          {/* Quick Links */}
          <div className="flex items-center gap-3 pt-4 border-t border-white/[0.08] w-full">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono text-slate-300 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08]"
            >
              <GithubIcon size={13} className="text-purple-400" />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono text-slate-300 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08]"
            >
              <LinkedinIcon size={13} className="text-cyan-400" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono text-slate-300 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08]"
            >
              <FileText size={13} className="text-slate-400" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </Html>

      {/* 2. Central 3D AI Neural Core Object */}
      <group ref={groupRef} position={[0.4, 0, -1]}>
        {/* Inner Glowing Core */}
        <Sphere ref={innerCoreRef} args={[0.75, 32, 32]}>
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#7c3aed"
            emissiveIntensity={2.0}
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>

        {/* Outer Translucent Glass Shell */}
        <Sphere args={[1.05, 32, 32]}>
          <meshPhysicalMaterial
            color="#0d1124"
            emissive="#22d3ee"
            emissiveIntensity={0.3}
            roughness={0.1}
            metalness={0.3}
            transmission={0.85}
            thickness={1.2}
            transparent
            opacity={0.7}
          />
        </Sphere>

        {/* Neural Nodes */}
        {nodePositions.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#06b6d4"
              emissiveIntensity={2.5}
            />
          </mesh>
        ))}

        {/* Neural Connecting Lines */}
        {linePositions.length > 0 && (
          <lineSegments>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={linePositions.length}
                array={new Float32Array(linePositions.flatMap((v) => [v.x, v.y, v.z]))}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#a78bfa" transparent opacity={0.32} />
          </lineSegments>
        )}

        {/* Orbital Rings */}
        <group ref={ring1Ref}>
          <Ring args={[1.45, 1.48, 64]}>
            <meshBasicMaterial color="#a78bfa" transparent opacity={0.4} side={THREE.DoubleSide} />
          </Ring>
        </group>

        <group ref={ring2Ref} rotation={[Math.PI / 3, 0, 0]}>
          <Ring args={[1.75, 1.77, 64]}>
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.3} side={THREE.DoubleSide} />
          </Ring>
        </group>

        <group ref={ring3Ref} rotation={[0, Math.PI / 4, Math.PI / 6]}>
          <Ring args={[2.05, 2.07, 64]}>
            <meshBasicMaterial color="#c084fc" transparent opacity={0.25} side={THREE.DoubleSide} />
          </Ring>
        </group>

        {/* Floating 3D Labels */}
        {FLOATING_LABELS.map((item) => (
          <Html
            key={item.text}
            position={item.position}
            center
            distanceFactor={6}
            style={{ pointerEvents: 'none' }}
          >
            <div className="px-2.5 py-0.5 rounded-full bg-[#050711]/90 border border-purple-500/40 text-[10px] font-mono font-medium text-purple-200 tracking-wider shadow-[0_0_12px_rgba(139,92,246,0.3)] backdrop-blur-md whitespace-nowrap select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block mr-1.5 shadow-[0_0_6px_#22d3ee]" />
              {item.text}
            </div>
          </Html>
        ))}
      </group>

      {/* 3. Right Floating 3D Portrait Panel */}
      <Html
        position={[3.4, 0, 0.2]}
        transform
        distanceFactor={4.8}
        className="w-[340px] select-none pointer-events-auto"
      >
        <div className="hero-portrait-frame rounded-[32px] p-3 shadow-[0_25px_80px_rgba(0,0,0,0.8)]">
          <div className="w-full h-full rounded-[26px] bg-[#070914]/90 border border-white/[0.08] p-5 flex flex-col justify-between">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
                <span className="font-mono text-xs font-semibold text-slate-200">PRIYANKA_AI</span>
              </div>
              <span className="font-mono text-[10px] text-cyan-300 bg-cyan-950/80 border border-cyan-500/40 px-2 py-0.5 rounded-full">
                ONLINE
              </span>
            </div>

            {/* Portrait Image / Fallback */}
            <div className="relative w-full aspect-[4/4.2] overflow-hidden rounded-2xl mb-3 flex items-center justify-center bg-[#090d1c]">
              {!imageError ? (
                <img
                  src="/profile.jpg"
                  alt="Priyanka - AI/ML Engineer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover rounded-2xl"
                />
              ) : (
                <div className="flex flex-col items-center justify-center p-4 text-center">
                  <div className="w-20 h-20 rounded-full border border-purple-500/30 flex items-center justify-center mb-2 bg-purple-950/40 text-2xl font-heading font-bold text-white">
                    P
                  </div>
                  <div className="font-heading font-bold text-sm text-white">Priyanka</div>
                  <div className="font-mono text-[10px] text-purple-300">B.Tech AI & Data Science</div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span className="flex items-center gap-1 text-slate-300">
                <BrainCircuit size={12} className="text-purple-400" />
                BUILD • TRAIN • DEPLOY
              </span>
              <span className="text-cyan-400">AREA_01</span>
            </div>
          </div>
        </div>
      </Html>
    </group>
  );
}
