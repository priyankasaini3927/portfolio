import React, { useState, useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, BrainCircuit, Code2, Workflow, Award, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

const MILESTONES = [
  {
    id: '01',
    number: '01',
    stage: '01',
    tag: 'AI & DATA SCIENCE',
    title: 'AI & Data Science',
    subtitle: 'B.Tech AI & Data Science',
    description: 'Building my foundation in AI, data structures and computer science.',
    icon: Code2,
    pos: [-5.6, 2.2, -12.0],
    cameraPos: [-4.2, 2.6, -7.0],
    cameraLook: [-5.6, 2.0, -12.0],
    color: '#a78bfa',
    emissive: '#8b5cf6',
  },
  {
    id: '02',
    number: '02',
    stage: '02',
    tag: 'PROJECT BUILDING',
    title: 'Project Building',
    subtitle: 'Applied Software & ML',
    description: 'Building practical projects across AI/ML, software and web development.',
    icon: BrainCircuit,
    pos: [-2.6, 0.6, -6.5],
    cameraPos: [-1.2, 1.2, -1.8],
    cameraLook: [-2.6, 0.4, -6.5],
    color: '#8b9cff',
    emissive: '#6366f1',
  },
  {
    id: '03',
    number: '03',
    stage: '03',
    tag: 'E-CELL',
    title: 'E-Cell',
    subtitle: 'Technical Coordinator',
    description: 'Technical Coordinator contributing to technical initiatives, web development and event activities.',
    icon: Award,
    pos: [0.4, -0.8, -1.8],
    cameraPos: [1.8, -0.2, 3.0],
    cameraLook: [0.4, -0.9, -1.8],
    color: '#7dd3fc',
    emissive: '#38bdf8',
  },
  {
    id: '04',
    number: '04',
    stage: '04',
    tag: 'AI / ML',
    title: 'AI / ML',
    subtitle: 'Exploration & Experimentation',
    description: 'Exploring machine learning through projects and experimentation.',
    icon: Workflow,
    pos: [3.4, -1.4, 3.2],
    cameraPos: [4.8, -0.8, 8.0],
    cameraLook: [3.4, -1.5, 3.2],
    color: '#c4b5fd',
    emissive: '#a78bfa',
  },
  {
    id: '05',
    number: '05',
    stage: 'NOW',
    tag: 'NOW — AI + AUTOMATION',
    title: 'NOW',
    subtitle: 'AI/ML + Automation',
    description: 'Building intelligent applications and exploring AI-powered automation.',
    icon: Sparkles,
    pos: [6.4, 0.8, 8.5],
    cameraPos: [7.8, 1.4, 13.5],
    cameraLook: [6.4, 0.8, 8.5],
    color: '#38bdf8',
    emissive: '#00f0ff',
    isDestination: true,
  },
];

// 1. Organic Glowing 3D Trajectory Path Spline
function JourneyPath3D() {
  const { curve, tubeGeo } = useMemo(() => {
    const points = MILESTONES.map((m) => new THREE.Vector3(...m.pos));

    // Add extra smooth control points before and after
    const pStart = new THREE.Vector3(-8.0, 3.2, -16.0);
    const pEnd = new THREE.Vector3(8.5, 1.5, 12.0);

    const fullPoints = [pStart, ...points, pEnd];
    const curveObj = new THREE.CatmullRomCurve3(fullPoints, false, 'catmullrom', 0.5);

    const geo = new THREE.TubeGeometry(curveObj, 128, 0.045, 12, false);
    return { curve: curveObj, tubeGeo: geo };
  }, []);

  const pathRef = useRef();

  useFrame((state, delta) => {
    if (pathRef.current) {
      pathRef.current.material.emissiveIntensity = 1.0 + Math.sin(state.clock.getElapsedTime() * 1.5) * 0.25;
    }
  });

  return (
    <group>
      {/* Primary Emissive Spline Trail */}
      <mesh ref={pathRef} geometry={tubeGeo}>
        <meshStandardMaterial
          color="#8b9cff"
          emissive="#7dd3fc"
          emissiveIntensity={1.2}
          roughness={0.2}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Atmospheric Soft Outer Glow Tube */}
      <mesh geometry={new THREE.TubeGeometry(curve, 96, 0.16, 8, false)}>
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#6366f1"
          emissiveIntensity={0.4}
          transparent
          opacity={0.15}
        />
      </mesh>
    </group>
  );
}

// 2. Physical 3D Milestone Node Object
function MilestoneNode3D({ milestone, index, isActive, onSelect }) {
  const group = useRef();
  const ring1 = useRef();
  const ring2 = useRef();
  const orb = useRef();
  const [hovered, setHovered] = useState(false);

  const isNow = milestone.isDestination;

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (ring1.current) ring1.current.rotation.z += delta * (isActive ? 0.6 : 0.2);
    if (ring2.current) ring2.current.rotation.x -= delta * (isActive ? 0.5 : 0.15);

    if (orb.current) {
      const scaleBase = isNow ? 1.4 : 1.0;
      const targetScale = (isActive ? 1.35 : hovered ? 1.18 : 1.0) * scaleBase;
      orb.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <group
      ref={group}
      position={milestone.pos}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(index);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Dynamic Point Light */}
      <pointLight
        color={milestone.color}
        intensity={isActive ? 3.5 : hovered ? 2.2 : 0.9}
        distance={6}
      />

      {/* Destination Special Spatial Gateway (NOW Milestone 05) */}
      {isNow ? (
        <group>
          {/* Outer Glass Portal Rings */}
          <mesh ref={ring1}>
            <torusGeometry args={[0.9, 0.03, 16, 64]} />
            <meshPhysicalMaterial
              color="#38bdf8"
              emissive="#00f0ff"
              emissiveIntensity={isActive ? 2.0 : 1.0}
              roughness={0.1}
              metalness={0.3}
              transparent
              opacity={0.8}
            />
          </mesh>
          <mesh ref={ring2} rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1.2, 0.02, 16, 64]} />
            <meshPhysicalMaterial
              color="#a78bfa"
              emissive="#8b5cf6"
              emissiveIntensity={isActive ? 1.5 : 0.8}
              roughness={0.2}
              transparent
              opacity={0.6}
            />
          </mesh>

          {/* Glowing Central AI Core Sphere */}
          <mesh ref={orb}>
            <sphereGeometry args={[0.42, 32, 32]} />
            <meshPhysicalMaterial
              color="#090c18"
              emissive={milestone.emissive}
              emissiveIntensity={isActive ? 2.5 : 1.4}
              roughness={0.1}
              transmission={0.8}
              thickness={0.5}
            />
          </mesh>
        </group>
      ) : (
        /* Regular Milestone Glass Orb Node (01 - 04) */
        <group>
          {/* Glass Outer Orbital Ring */}
          <mesh ref={ring1}>
            <torusGeometry args={[0.55, 0.022, 16, 48]} />
            <meshPhysicalMaterial
              color={milestone.color}
              emissive={milestone.emissive}
              emissiveIntensity={isActive ? 1.6 : 0.6}
              roughness={0.2}
              transparent
              opacity={0.7}
            />
          </mesh>

          {/* Physical Luminous Core Sphere */}
          <mesh ref={orb}>
            <sphereGeometry args={[0.26, 32, 32]} />
            <meshPhysicalMaterial
              color="#0a0e1c"
              emissive={milestone.color}
              emissiveIntensity={isActive ? 2.2 : hovered ? 1.6 : 1.0}
              roughness={0.25}
              transmission={0.75}
            />
          </mesh>
        </group>
      )}

      {/* Floating 3D Node Label */}
      <Html position={[0, isNow ? -1.5 : -0.9, 0]} center transform distanceFactor={9}>
        <button
          onClick={() => onSelect(index)}
          className={`px-3 py-1 rounded-full font-mono text-[11px] whitespace-nowrap transition-all duration-300 pointer-events-auto cursor-pointer flex items-center gap-1.5 ${isActive
              ? 'bg-purple-500/30 border border-cyan-400/80 text-white font-bold shadow-[0_0_20px_rgba(56,189,248,0.5)] scale-110'
              : hovered
                ? 'bg-purple-500/20 border border-purple-400/60 text-purple-200 scale-105'
                : 'bg-black/75 border border-white/15 text-slate-300 hover:text-white'
            }`}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: milestone.color }}
          />
          <span>{milestone.number}</span>
          <span className="opacity-60">•</span>
          <span>{milestone.tag}</span>
        </button>
      </Html>
    </group>
  );
}

// 3. Camera Controller with Smooth Lerp Easing
function CameraJourneyRig({ activeIndex }) {
  const current = MILESTONES[activeIndex];
  const posVec = useRef(new THREE.Vector3(...MILESTONES[0].cameraPos));
  const lookVec = useRef(new THREE.Vector3(...MILESTONES[0].cameraLook));

  useFrame((state) => {
    const targetPos = new THREE.Vector3(...current.cameraPos);
    const targetLook = new THREE.Vector3(...current.cameraLook);

    posVec.current.lerp(targetPos, 0.05);
    lookVec.current.lerp(targetLook, 0.05);

    state.camera.position.copy(posVec.current);
    state.camera.lookAt(lookVec.current);
  });

  return null;
}

export default function JourneyTimeline3D() {
  const [activeNode, setActiveNode] = useState(4); // Default to NOW destination
  const activeMilestone = MILESTONES[activeNode];

  // Scroll wheel navigation inside stage
  const handleWheel = (e) => {
    if (Math.abs(e.deltaY) > 25) {
      if (e.deltaY > 0) {
        setActiveNode((prev) => Math.min(MILESTONES.length - 1, prev + 1));
      } else {
        setActiveNode((prev) => Math.max(0, prev - 1));
      }
    }
  };

  return (
    <div
      onWheel={handleWheel}
      className="relative w-full max-w-[1360px] mx-auto px-4 sm:px-8 py-2 select-none flex flex-col justify-between min-h-[580px] sm:min-h-[620px]"
    >
      {/* 1. Compact Editorial Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] relative z-20">
        <div className="flex flex-col items-start max-w-2xl">
          <div className="flex items-center gap-2.5 mb-1">
            <span className="text-[11px] font-mono tracking-widest text-purple-300 uppercase">
              MY JOURNEY
            </span>
            <span className="w-1 h-1 rounded-full bg-slate-500" />
            <span className="text-xs text-slate-400 font-normal">
              Spatial Engineering Growth Trajectory
            </span>
          </div>
          <h2 className="font-heading font-medium text-lg sm:text-xl text-white tracking-tight leading-snug">
            From learning the fundamentals to building intelligent applications and exploring automation.
          </h2>
        </div>

        {/* Spatial Step Counter */}
        <div className="hidden sm:flex items-center gap-2 font-mono text-xs bg-white/[0.03] border border-white/[0.08] px-3.5 py-1.5 rounded-full">
          <span className="text-cyan-300 font-bold">0{activeNode + 1}</span>
          <span className="text-slate-500">/</span>
          <span className="text-slate-400">0{MILESTONES.length}</span>
        </div>
      </div>

      {/* 2. 3D Spatial Canvas Stage */}
      <div className="relative w-full h-[420px] sm:h-[460px] my-2 rounded-3xl overflow-hidden bg-[#07080d]/80 border border-white/[0.06]">

        {/* Full Interactive R3F Canvas */}
        <Canvas
          camera={{ position: MILESTONES[4].cameraPos, fov: 42, near: 0.1, far: 100 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          className="w-full h-full"
        >
          <color attach="background" args={['#07080d']} />
          <fog attach="fog" args={['#07080d', 4, 30]} />

          {/* Ambient & Soft Studio Lights */}
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 12, 10]} intensity={1.2} color="#f5f3ff" />
          <directionalLight position={[-10, -8, -10]} intensity={0.6} color="#7dd3fc" />

          {/* 3D Spline Path & Nodes */}
          <JourneyPath3D />

          {MILESTONES.map((m, idx) => (
            <MilestoneNode3D
              key={m.id}
              milestone={m}
              index={idx}
              isActive={idx === activeNode}
              onSelect={(i) => setActiveNode(i)}
            />
          ))}

          {/* Camera Motion Controller */}
          <CameraJourneyRig activeIndex={activeNode} />
        </Canvas>

        {/* 3. Single Active Floating Glass Information Panel (Beside Focused Node) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMilestone.id}
            initial={{ opacity: 0, x: 25, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -25, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-6 right-6 sm:right-10 z-30 w-full max-w-[340px] p-6 rounded-[28px] bg-[#090c18]/90 border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_35px_rgba(167,139,250,0.2)] backdrop-blur-2xl pointer-events-auto"
          >
            <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold tracking-wider border ${activeMilestone.isDestination
                      ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-300'
                      : 'bg-purple-500/15 border-purple-400/40 text-purple-300'
                    }`}
                >
                  {activeMilestone.tag}
                </span>
              </div>
              <activeMilestone.icon size={16} style={{ color: activeMilestone.color }} />
            </div>

            <h3 className="font-heading font-semibold text-xl text-white mb-1 leading-snug">
              {activeMilestone.title}
            </h3>
            <div className="text-xs font-medium text-purple-300/90 mb-3 font-mono">
              {activeMilestone.subtitle}
            </div>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal mb-4">
              {activeMilestone.description}
            </p>

            <div className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <CheckCircle2 size={12} /> Verified Milestone
              </span>
              <span>{activeMilestone.isDestination ? 'DESTINATION' : `STEP_0${activeNode + 1}`}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Environment Hint Overlay */}
        <div className="absolute bottom-4 left-6 pointer-events-none text-[11px] font-mono text-slate-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>SCROLL OR CLICK NODES TO NAVIGATE 3D TRAJECTORY</span>
        </div>
      </div>

      {/* 3. Bottom Stepper Navigation & Milestone Pills */}
      <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-4 relative z-30 pointer-events-auto">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveNode((prev) => (prev - 1 + MILESTONES.length) % MILESTONES.length);
            }}
            aria-label="Previous Milestone"
            className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-purple-500/25 border border-white/[0.12] hover:border-purple-400/60 flex items-center justify-center text-white transition-all cursor-pointer pointer-events-auto active:scale-95 shadow-lg"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-xs font-mono text-slate-300 min-w-[50px] text-center font-bold">
            0{activeNode + 1} / 0{MILESTONES.length}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveNode((prev) => (prev + 1) % MILESTONES.length);
            }}
            aria-label="Next Milestone"
            className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-purple-500/25 border border-white/[0.12] hover:border-purple-400/60 flex items-center justify-center text-white transition-all cursor-pointer pointer-events-auto active:scale-95 shadow-lg"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Milestone Node Selector Pills */}
        <div className="hidden sm:flex items-center gap-2">
          {MILESTONES.map((n, idx) => (
            <button
              key={n.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveNode(idx);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all duration-300 cursor-pointer pointer-events-auto ${idx === activeNode
                  ? 'bg-purple-500/30 border border-purple-400/70 text-white font-semibold shadow-[0_0_15px_rgba(167,139,250,0.4)] scale-105'
                  : 'bg-white/[0.03] border border-white/[0.08] text-slate-300 hover:text-white hover:bg-white/[0.1] hover:border-purple-400/40'
                }`}
            >
              {n.number} · {n.tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
