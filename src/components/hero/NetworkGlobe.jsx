import React, { useEffect, useRef } from 'react';

export default function NetworkGlobe({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let isVisible = true;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Device Pixel Ratio scaling
    const size = 720;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Sphere parameters
    const nodeCount = window.innerWidth < 768 ? 45 : 90;
    const radius = 240;
    const center = { x: size / 2, y: size / 2 };
    const distanceThreshold = 110;

    // Generate 3D points on sphere (Fibonacci lattice distribution)
    const nodes = [];
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y); // radius at y
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      nodes.push({
        x: x * radius,
        y: y * radius,
        z: z * radius,
        baseX: x * radius,
        baseY: y * radius,
        baseZ: z * radius,
      });
    }

    let angleY = 0;
    let angleX = 0.2; // Slight downward tilt

    const render = () => {
      ctx.clearRect(0, 0, size, size);

      if (!prefersReducedMotion) {
        angleY += 0.0012; // Rotation speed
      }

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Project 3D points to 2D
      const projectedNodes = nodes.map((node) => {
        // Rotate around Y
        let x1 = node.baseX * cosY - node.baseZ * sinY;
        let z1 = node.baseX * sinY + node.baseZ * cosY;
        let y1 = node.baseY;

        // Rotate around X
        let y2 = y1 * cosX - z1 * sinX;
        let z2 = y1 * sinX + z1 * cosX;

        // Perspective projection
        const perspective = 600 / (600 + z2);
        const px = center.x + x1 * perspective;
        const py = center.y + y2 * perspective;
        const alpha = Math.max(0.15, (z2 + radius) / (2 * radius)); // Depth-based opacity

        return { x: px, y: py, z: z2, alpha };
      });

      // Draw connecting lines
      for (let i = 0; i < projectedNodes.length; i++) {
        for (let j = i + 1; j < projectedNodes.length; j++) {
          const n1 = projectedNodes[i];
          const n2 = projectedNodes[j];

          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < distanceThreshold) {
            const lineAlpha = (1 - dist / distanceThreshold) * 0.22 * Math.min(n1.alpha, n2.alpha);
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = `rgba(96, 165, 250, ${lineAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      projectedNodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96, 165, 250, ${node.alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#60a5fa';
        ctx.fill();
        ctx.shadowBlur = 0; // Reset
      });

      if (isVisible && !prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    // IntersectionObserver to pause offscreen animation
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReducedMotion) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(canvas);
    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className={`relative w-[720px] h-[720px] pointer-events-none select-none ${className}`}
      style={{
        maskImage: 'radial-gradient(circle at center, black 55%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(circle at center, black 55%, transparent 100%)',
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
