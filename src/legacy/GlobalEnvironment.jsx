import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function GlobalEnvironment() {
  const particlesRef = useRef();

  // Wide-scale spatial particle constellation spanning the whole world (Z: 20 to -220)
  const { positions, colors } = useMemo(() => {
    const count = 450;
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const colorViolet = new THREE.Color('#8b5cf6');
    const colorCyan = new THREE.Color('#06b6d4');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 2] = Math.random() * -220 + 20; // Z depth spanning all zones

      const mixed = colorViolet.clone().lerp(colorCyan, Math.random());
      cols[i * 3] = mixed.r;
      cols[i * 3 + 1] = mixed.g;
      cols[i * 3 + 2] = mixed.b;
    }
    return { positions: pos, colors: cols };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (particlesRef.current) {
      particlesRef.current.rotation.z = t * 0.008;
    }
  });

  return (
    <>
      {/* 1. Deep Atmospheric Fog */}
      <fog attach="fog" args={['#030407', 8, 85]} />
      <color attach="background" args={['#030407']} />

      {/* 2. Coherent Global Lighting System */}
      <ambientLight intensity={0.7} />
      
      {/* Primary Key Light (Violet) */}
      <directionalLight position={[10, 20, 15]} intensity={1.5} color="#a855f7" />
      
      {/* Secondary Fill Light (Electric Blue / Cyan) */}
      <directionalLight position={[-15, -10, -20]} intensity={1.2} color="#06b6d4" />

      {/* Waypoint Point Lights along the spatial path */}
      <pointLight position={[0, 4, 0]} intensity={2.5} color="#8b5cf6" distance={18} />
      <pointLight position={[0, 4, -25]} intensity={2.2} color="#06b6d4" distance={20} />
      <pointLight position={[0, 4, -50]} intensity={2.4} color="#8b5cf6" distance={20} />
      <pointLight position={[0, 4, -75]} intensity={2.5} color="#38bdf8" distance={22} />
      <pointLight position={[0, 4, -100]} intensity={2.2} color="#a855f7" distance={20} />
      <pointLight position={[0, 4, -125]} intensity={2.3} color="#06b6d4" distance={20} />
      <pointLight position={[0, 4, -150]} intensity={2.4} color="#8b5cf6" distance={20} />
      <pointLight position={[0, 4, -175]} intensity={3.0} color="#06b6d4" distance={25} />

      {/* 3. Deep Space Particle Constellation */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          vertexColors
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>

      {/* 4. Subtle Floor Grid Plane */}
      <gridHelper
        args={[160, 80, '#7c3aed', '#1e1b4b']}
        position={[0, -6, -80]}
        rotation={[0, 0, 0]}
      />

      {/* 5. Subtle Ceiling Data Grid Plane */}
      <gridHelper
        args={[160, 80, '#06b6d4', '#0f172a']}
        position={[0, 10, -80]}
        rotation={[0, 0, 0]}
      />
    </>
  );
}
