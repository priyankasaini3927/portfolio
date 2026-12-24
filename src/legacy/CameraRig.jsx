import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const ZONE_WAYPOINTS = {
  home: { z: 5.2, y: 0, lookZ: 0 },
  about: { z: -20, y: 0.2, lookZ: -25 },
  skills: { z: -45, y: 0.2, lookZ: -50 },
  projects: { z: -70, y: 0, lookZ: -75 },
  journey: { z: -95, y: 0, lookZ: -100 },
  achievements: { z: -120, y: 0, lookZ: -125 },
  terminal: { z: -145, y: 0, lookZ: -150 },
  contact: { z: -170, y: 0, lookZ: -175 },
};

export default function CameraRig({ scrollProgress, activeTargetZone, mouse }) {
  const currentPos = useRef(new THREE.Vector3(0, 0, 5.2));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    // 1. Calculate Target Camera Position based on active target or continuous scroll progress
    let targetZ = 5.2 - scrollProgress * 175.2;
    let targetY = 0;
    let targetLookZ = targetZ - 5;

    if (activeTargetZone && ZONE_WAYPOINTS[activeTargetZone]) {
      const wp = ZONE_WAYPOINTS[activeTargetZone];
      targetZ = wp.z;
      targetY = wp.y;
      targetLookZ = wp.lookZ;
    }

    // 2. Add subtle mouse parallax offset
    const parallaxX = mouse.current.x * 0.45;
    const parallaxY = mouse.current.y * 0.35;

    // 3. Smooth Lerp Camera Position
    currentPos.current.x = THREE.MathUtils.lerp(currentPos.current.x, parallaxX, 0.06);
    currentPos.current.y = THREE.MathUtils.lerp(currentPos.current.y, targetY + parallaxY, 0.06);
    currentPos.current.z = THREE.MathUtils.lerp(currentPos.current.z, targetZ, 0.07);

    // 4. Smooth Lerp LookAt Target
    currentLookAt.current.x = THREE.MathUtils.lerp(currentLookAt.current.x, parallaxX * 0.3, 0.06);
    currentLookAt.current.y = THREE.MathUtils.lerp(currentLookAt.current.y, parallaxY * 0.3, 0.06);
    currentLookAt.current.z = THREE.MathUtils.lerp(currentLookAt.current.z, targetLookZ, 0.07);

    // 5. Apply to Camera
    state.camera.position.copy(currentPos.current);
    state.camera.lookAt(currentLookAt.current);
  });

  return null;
}
