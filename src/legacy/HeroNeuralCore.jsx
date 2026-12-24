import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Sphere, Ring, Line } from '@react-three/drei';
import * as THREE from 'three';

const LABELS = [
  { text: 'AI', position: [1.8, 1.2, 0.4] },
  { text: 'ML', position: [-1.9, 0.8, -0.5] },
  { text: 'AUTOMATION', position: [0.2, -1.9, 1.2] },
  { text: 'DATA', position: [-1.4, -1.3, -1.0] },
  { text: 'MODELS', position: [1.6, -1.0, -0.8] },
  { text: 'APIs', position: [-0.5, 1.9, 0.9] },
];

export default function HeroNeuralCore({ mouse }) {
  const groupRef = useRef();
  const innerCoreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const pointsRef = useRef();

  // Generate neural nodes & connecting lines
  const { nodePositions, linePositions } = useMemo(() => {
    const nodes = [];
    const count = 28;
    const radius = 1.65;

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
        if (dist < 1.35) {
          lines.push(nodes[i]);
          lines.push(nodes[j]);
        }
      }
    }

    return { nodePositions: nodes, linePositions: lines };
  }, []);

  // Ambient floating background particles
  const particles = useMemo(() => {
    const count = 90;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 8;
      pos[i + 1] = (Math.random() - 0.5) * 8;
      pos[i + 2] = (Math.random() - 0.5) * 6;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Subtle rotation of neural core
    if (groupRef.current) {
      // Smooth lerp towards mouse position
      const targetRotX = mouse.current.y * 0.25;
      const targetRotY = mouse.current.x * 0.35 + t * 0.08;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);
    }

    // Inner glowing core pulse
    if (innerCoreRef.current) {
      const scale = 1 + Math.sin(t * 2.2) * 0.04;
      innerCoreRef.current.scale.set(scale, scale, scale);
    }

    // Individual orbital ring counter-rotations
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.25;
    if (ring2Ref.current) ring2Ref.current.rotation.x += delta * 0.18;
    if (ring3Ref.current) ring3Ref.current.rotation.y += delta * 0.14;

    // Particle drift
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* 1. Inner Glowing Emissive Sphere */}
      <Sphere ref={innerCoreRef} args={[0.75, 32, 32]}>
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#7c3aed"
          emissiveIntensity={1.8}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>

      {/* 2. Outer Translucent Dark Glass Shell */}
      <Sphere args={[1.05, 32, 32]}>
        <meshPhysicalMaterial
          color="#0d1124"
          emissive="#22d3ee"
          emissiveIntensity={0.25}
          roughness={0.1}
          metalness={0.3}
          transmission={0.85}
          thickness={1.2}
          transparent
          opacity={0.65}
          wireframe={false}
        />
      </Sphere>

      {/* 3. Neural Nodes (Points on Outer Lattice) */}
      {nodePositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={2.5}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* 4. Neural Network Geometric Connecting Lines */}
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
          <lineBasicMaterial color="#a78bfa" transparent opacity={0.28} linewidth={1} />
        </lineSegments>
      )}

      {/* 5. Precision Orbital Rings */}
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

      {/* 6. Floating 3D Minimal Tech Labels */}
      {LABELS.map((item, idx) => (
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

      {/* 7. Surrounding Floating Particle Field */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particles.length / 3}
            array={particles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#c4b5fd"
          transparent
          opacity={0.5}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
