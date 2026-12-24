import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 1. Zone 1: Neural AI Network Sphere & Core (Z: 0) — Matching DESIGN_REFERENCE.png
const LuminousAICore = React.memo(function LuminousAICore({ mouse }) {
  const group = useRef();
  const innerSphere = useRef();
  const neuralMesh = useRef();
  const pointsRef = useRef();
  const arc1 = useRef();
  const arc2 = useRef();

  // Generate neural node points
  const points = useMemo(() => {
    const p = [];
    const count = 120;
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.0 + (Math.random() - 0.5) * 0.4;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      p.push(x, y, z);
    }
    return new Float32Array(p);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.x = mouse.current.y * 0.1;
      group.current.rotation.y = mouse.current.x * 0.12 + t * 0.04;
    }
    if (innerSphere.current) {
      const s = 1 + Math.sin(t * 1.5) * 0.05;
      innerSphere.current.scale.set(s, s, s);
    }
    if (neuralMesh.current) {
      neuralMesh.current.rotation.y -= delta * 0.08;
      neuralMesh.current.rotation.x += delta * 0.04;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.06;
    }
    if (arc1.current) arc1.current.rotation.z += delta * 0.12;
    if (arc2.current) arc2.current.rotation.x += delta * 0.1;
  });

  return (
    <group ref={group} position={[3.6, 0.2, 0]}>
      {/* Inner Atmospheric Luminous Core */}
      <mesh ref={innerSphere}>
        <sphereGeometry args={[1.1, 32, 32]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#6366f1"
          emissiveIntensity={1.4}
          roughness={0.5}
        />
      </mesh>

      {/* Neural Network Wireframe Sphere (Reference style) */}
      <mesh ref={neuralMesh}>
        <icosahedronGeometry args={[2.0, 2]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#818cf8"
          emissiveIntensity={0.6}
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Neural Connecting Nodes / Particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[points, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#7dd3fc"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Outer Delicate Orbital Rings */}
      <mesh ref={arc1} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.5, 0.012, 16, 120]} />
        <meshStandardMaterial color="#c4b5fd" emissive="#a78bfa" emissiveIntensity={0.8} />
      </mesh>
      <mesh ref={arc2} rotation={[-Math.PI / 5, Math.PI / 3, 0]}>
        <torusGeometry args={[2.8, 0.01, 16, 120]} />
        <meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
});

// 2. Zone 2: About Spatial Sculpture (Z: -25) — Sculptural frosted forms
const AboutSculpture = React.memo(function AboutSculpture() {
  const group = useRef();
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={group} position={[3.8, 0, -25]}>
      <mesh position={[0, 1.2, 0]}>
        <octahedronGeometry args={[1.3, 2]} />
        <meshPhysicalMaterial
          color="#111522"
          emissive="#a78bfa"
          emissiveIntensity={0.6}
          roughness={0.2}
          transmission={0.7}
          transparent
          opacity={0.5}
        />
      </mesh>
      <mesh position={[-1.2, -1.1, 0]}>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshPhysicalMaterial
          color="#111522"
          emissive="#7dd3fc"
          emissiveIntensity={0.5}
          roughness={0.2}
          transmission={0.7}
          transparent
          opacity={0.5}
        />
      </mesh>
      <mesh position={[1.2, -1.1, 0]}>
        <dodecahedronGeometry args={[0.9, 1]} />
        <meshPhysicalMaterial
          color="#111522"
          emissive="#8b9cff"
          emissiveIntensity={0.5}
          roughness={0.2}
          transmission={0.7}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
});

// 3. Zone 3: Tech Constellation (Z: -50) — Soft orbital satellite spheres
const TechConstellation = React.memo(function TechConstellation() {
  const group = useRef();
  const satellites = useMemo(() => {
    return Array.from({ length: 8 }).map((_, i) => ({
      angle: (i / 8) * Math.PI * 2,
      radius: 3.2,
      size: 0.18,
      color: i % 2 === 0 ? '#a78bfa' : '#7dd3fc',
    }));
  }, []);

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.08;
  });

  return (
    <group position={[3.5, 0, -50]}>
      {/* Central Luminous Orb */}
      <mesh>
        <sphereGeometry args={[1.1, 32, 32]} />
        <meshPhysicalMaterial
          color="#151928"
          emissive="#8b9cff"
          emissiveIntensity={1.2}
          roughness={0.3}
          transmission={0.75}
        />
      </mesh>

      <group ref={group}>
        {satellites.map((s, i) => (
          <mesh key={i} position={[Math.cos(s.angle) * s.radius, Math.sin(s.angle) * 0.6, Math.sin(s.angle) * s.radius]}>
            <sphereGeometry args={[s.size, 16, 16]} />
            <meshStandardMaterial color={s.color} emissive={s.color} emissiveIntensity={1.5} roughness={0.3} />
          </mesh>
        ))}
      </group>
    </group>
  );
});

// 4. Zone 4: Projects Architectural Gallery (Z: -75) — Soft architectural plinths
const ProjectsGallery = React.memo(function ProjectsGallery() {
  return (
    <group position={[0, -2.8, -75]}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[4.5, 4.8, 0.3, 40]} />
        <meshStandardMaterial color="#0c0e15" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.2, 4.3, 64]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
});

// 5. Zone 5: Journey Illuminated Path (Z: -100) — Calm glowing spline
const JourneyIllumination = React.memo(function JourneyIllumination() {
  const curve = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      points.push(new THREE.Vector3((t - 0.5) * 12, Math.sin(t * Math.PI) * 1.2, -100 + (t - 0.5) * 12));
    }
    return new THREE.CatmullRomCurve3(points);
  }, []);

  const tubeGeo = useMemo(() => new THREE.TubeGeometry(curve, 64, 0.05, 8, false), [curve]);

  return (
    <group>
      <mesh geometry={tubeGeo}>
        <meshStandardMaterial color="#a78bfa" emissive="#8b9cff" emissiveIntensity={1.2} roughness={0.3} />
      </mesh>
      {[-4, -1.3, 1.3, 4].map((x, i) => (
        <mesh key={i} position={[x, 0.6, -100]}>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial color="#7dd3fc" emissive="#7dd3fc" emissiveIntensity={1.8} />
        </mesh>
      ))}
    </group>
  );
});

// 6. Zone 6: Achievements Pedestals (Z: -125)
const AchievementsPlinths = React.memo(function AchievementsPlinths() {
  return (
    <group position={[0, -2.2, -125]}>
      <mesh position={[-3.6, 0, 0]}>
        <boxGeometry args={[3.2, 0.3, 3.2]} />
        <meshStandardMaterial color="#0c0e15" roughness={0.5} />
      </mesh>
      <mesh position={[3.6, 0, 0]}>
        <boxGeometry args={[3.2, 0.3, 3.2]} />
        <meshStandardMaterial color="#0c0e15" roughness={0.5} />
      </mesh>
    </group>
  );
});

// 7. Zone 7: Terminal Console Mesh (Z: -150)
const TerminalPlatform = React.memo(function TerminalPlatform() {
  return (
    <group position={[0, -2.2, -150]}>
      <mesh>
        <boxGeometry args={[8.5, 0.3, 3.8]} />
        <meshStandardMaterial color="#0c0e15" roughness={0.4} />
      </mesh>
    </group>
  );
});

// 8. Zone 8: Contact Luminous Gateway (Z: -175) — Soft architectural energy ribbons
const LuminousGateway = React.memo(function LuminousGateway() {
  const torus1 = useRef();
  const torus2 = useRef();

  useFrame((state, delta) => {
    if (torus1.current) torus1.current.rotation.z += delta * 0.08;
    if (torus2.current) torus2.current.rotation.z -= delta * 0.06;
  });

  return (
    <group position={[0, 0, -175]}>
      <mesh ref={torus1} position={[0, 0, -5]}>
        <torusGeometry args={[5.2, 0.04, 16, 100]} />
        <meshStandardMaterial color="#a78bfa" emissive="#8b5cf6" emissiveIntensity={1.5} roughness={0.3} />
      </mesh>
      <mesh ref={torus2} position={[0, 0, -5.5]}>
        <torusGeometry args={[6.6, 0.03, 16, 100]} />
        <meshStandardMaterial color="#7dd3fc" emissive="#8b9cff" emissiveIntensity={1.2} roughness={0.3} />
      </mesh>
    </group>
  );
});

// 9. Camera Controller with smooth cinematic transitions
function CameraRig({ scrollProgress, mouse }) {
  const pos = useRef(new THREE.Vector3(0, 0, 6.0));
  const look = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state) => {
    const targetZ = 6.0 - scrollProgress * 181.0;
    const parallaxX = mouse.current.x * 0.3;
    const parallaxY = mouse.current.y * 0.2;

    pos.current.x = THREE.MathUtils.lerp(pos.current.x, parallaxX, 0.06);
    pos.current.y = THREE.MathUtils.lerp(pos.current.y, parallaxY, 0.06);
    pos.current.z = THREE.MathUtils.lerp(pos.current.z, targetZ, 0.06);

    look.current.x = THREE.MathUtils.lerp(look.current.x, parallaxX * 0.2, 0.06);
    look.current.y = THREE.MathUtils.lerp(look.current.y, parallaxY * 0.2, 0.06);
    look.current.z = THREE.MathUtils.lerp(look.current.z, targetZ - 6.0, 0.06);

    state.camera.position.copy(pos.current);
    state.camera.lookAt(look.current);
  });

  return null;
}

// 10. Calm Diffused Starfield Atmosphere
const CalmStarfield = React.memo(function CalmStarfield() {
  const pointsRef = useRef();
  const { pos, col } = useMemo(() => {
    const count = 350;
    const p = new Float32Array(count * 3);
    const c = new Float32Array(count * 3);
    const c1 = new THREE.Color('#a78bfa');
    const c2 = new THREE.Color('#7dd3fc');
    const tempColor = new THREE.Color();

    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 50;
      p[i * 3 + 1] = (Math.random() - 0.5) * 35;
      p[i * 3 + 2] = Math.random() * -230 + 15;

      tempColor.copy(c1).lerp(c2, Math.random());
      c[i * 3] = tempColor.r;
      c[i * 3 + 1] = tempColor.g;
      c[i * 3 + 2] = tempColor.b;
    }
    return { pos: p, col: c };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) pointsRef.current.rotation.z = state.clock.getElapsedTime() * 0.003;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={pos.length / 3} array={pos} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={col.length / 3} array={col} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.045} vertexColors transparent opacity={0.3} sizeAttenuation />
    </points>
  );
});

export default function WorldScene({ scrollProgress, mouse }) {
  return (
    <div className="fixed inset-0 w-full h-full z-0 overflow-hidden bg-[#07080c]">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.0], fov: 45, near: 0.1, far: 300 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#07080c']} />
        <fog attach="fog" args={['#07080c', 10, 95]} />

        {/* Soft Studio Lighting */}
        <ambientLight intensity={0.9} />
        <directionalLight position={[10, 15, 12]} intensity={1.4} color="#f5f3ff" />
        <directionalLight position={[-12, -8, -15]} intensity={0.8} color="#7dd3fc" />

        {/* Spatial Illumination Beacons */}
        <pointLight position={[3.2, 2, 0]} intensity={2.2} color="#a78bfa" distance={18} />
        <pointLight position={[3.8, 2, -25]} intensity={1.8} color="#7dd3fc" distance={20} />
        <pointLight position={[3.5, 2, -50]} intensity={2.0} color="#8b9cff" distance={20} />
        <pointLight position={[0, 3, -75]} intensity={2.4} color="#c4b5fd" distance={24} />
        <pointLight position={[0, 2, -100]} intensity={1.8} color="#a78bfa" distance={20} />
        <pointLight position={[0, 2, -125]} intensity={1.8} color="#7dd3fc" distance={20} />
        <pointLight position={[0, 2, -150]} intensity={2.0} color="#8b9cff" distance={20} />
        <pointLight position={[0, 3, -175]} intensity={2.5} color="#c4b5fd" distance={26} />

        {/* 3D Visual Objects */}
        <CalmStarfield />
        <LuminousAICore mouse={mouse} />
        <AboutSculpture />
        <TechConstellation />
        <ProjectsGallery />
        <JourneyIllumination />
        <AchievementsPlinths />
        <TerminalPlatform />
        <LuminousGateway />

        {/* Camera Rig */}
        <CameraRig scrollProgress={scrollProgress} mouse={mouse} />
      </Canvas>
    </div>
  );
}
