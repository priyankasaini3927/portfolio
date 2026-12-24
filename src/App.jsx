import React, { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react';
import { MotionConfig } from 'motion/react';
import LoadingScreen from './components/ui/LoadingScreen';
import Navbar3D from './components/ui/Navbar3D';
import HUDControls from './components/ui/HUDControls';
import SpatialHUD from './components/ui/SpatialHUD';
import ErrorBoundary from './components/ui/ErrorBoundary';
import { NAV_LINKS } from './data/portfolioData';

const WorldScene = lazy(() => import('./components/3d/WorldScene'));

export default function App() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeZone, setActiveZone] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollContainerRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const activeZoneRef = useRef(activeZone);

  useEffect(() => {
    activeZoneRef.current = activeZone;
  }, [activeZone]);

  // 1. Loading sequence
  useEffect(() => {
    let cancelled = false;
    let current = 0;
    let finishTimeoutId = null;

    const intervalId = setInterval(() => {
      if (cancelled) return;
      current += Math.random() * 30 + 15;
      if (current >= 100) {
        current = 100;
        setLoadProgress(100);
        clearInterval(intervalId);
        finishTimeoutId = setTimeout(() => {
          if (!cancelled) {
            setIsLoaded(true);
          }
        }, 400);
      } else {
        setLoadProgress(current);
      }
    }, 100);

    return () => {
      cancelled = true;
      clearInterval(intervalId);
      if (finishTimeoutId !== null) {
        clearTimeout(finishTimeoutId);
      }
    };
  }, []);

  // 2. Mouse tracking for parallax
  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 3. Scroll progress calculation
  const handleScroll = (e) => {
    const el = e.target;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) return;

    const progress = Math.max(0, Math.min(1, el.scrollTop / maxScroll));
    setScrollProgress(progress);

    const maxIndex = Math.max(0, NAV_LINKS.length - 1);
    const zoneIndex = Math.max(0, Math.min(maxIndex, Math.round(progress * maxIndex)));
    const targetZone = NAV_LINKS[zoneIndex];
    if (targetZone) {
      setActiveZone(targetZone.id);
    }
  };

  // 4. Waypoint Leap
  const navigateToZone = useCallback((id) => {
    const targetIdx = NAV_LINKS.findIndex((l) => l.id === id);
    if (targetIdx === -1) return;

    setActiveZone(id);
    if (scrollContainerRef.current) {
      const maxIndex = Math.max(1, NAV_LINKS.length - 1);
      const targetProgress = NAV_LINKS.length <= 1 ? 0 : targetIdx / maxIndex;
      const maxScroll =
        scrollContainerRef.current.scrollHeight - scrollContainerRef.current.clientHeight;
      if (maxScroll > 0) {
        scrollContainerRef.current.scrollTo({
          top: targetProgress * maxScroll,
          behavior: 'smooth',
        });
      }
    }
  }, []);

  // 5. Arrow Key Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) {
        return;
      }

      const target = e.target;
      if (
        target instanceof Element &&
        ((target instanceof HTMLElement && target.isContentEditable) ||
          target.closest('input, textarea, select, button, a, [role="button"], [contenteditable], [contenteditable="true"]'))
      ) {
        return;
      }

      const currentIdx = NAV_LINKS.findIndex((l) => l.id === activeZoneRef.current);
      if (currentIdx === -1) return;

      if ((e.key === 'ArrowDown' || e.key === 'PageDown') && currentIdx < NAV_LINKS.length - 1) {
        e.preventDefault();
        navigateToZone(NAV_LINKS[currentIdx + 1].id);
      } else if ((e.key === 'ArrowUp' || e.key === 'PageUp') && currentIdx > 0) {
        e.preventDefault();
        navigateToZone(NAV_LINKS[currentIdx - 1].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigateToZone]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-screen h-dvh overflow-hidden bg-[#030407] text-white">
      {/* 1. Loading sequence */}
      <LoadingScreen progress={loadProgress} isLoaded={isLoaded} />

      {/* 2. Full 3D World Canvas */}
      <ErrorBoundary
        fallbackTitle="3D Spatial Scene Unavailable"
        fallbackMessage="The WebGL 3D environment could not be rendered on this device. All portfolio sections remain accessible."
      >
        <Suspense fallback={<div className="fixed inset-0 w-full h-full z-0 bg-[#07080c]" />}>
          <WorldScene scrollProgress={scrollProgress} mouse={mouse} />
        </Suspense>
      </ErrorBoundary>

      {/* 3. Synchronized Interactive Spatial HUD Layer */}
      <SpatialHUD activeZone={activeZone} onNavigate={navigateToZone} />

      {/* 4. Top 3D Navigation Bar */}
      <Navbar3D activeZone={activeZone} onNavigate={navigateToZone} />

      {/* 5. Bottom Telemetry & Leap HUD */}
      <HUDControls activeZone={activeZone} scrollProgress={scrollProgress} onNavigate={navigateToZone} />

      {/* 6. Continuous Spatial Scroll Driver Plane */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="fixed inset-0 z-10 overflow-y-auto pointer-events-auto custom-scroll-driver"
        style={{ scrollBehavior: 'smooth' }}
      >
        <div className="h-[750vh] w-full pointer-events-none" />
      </div>
      </div>
    </MotionConfig>
  );
}
