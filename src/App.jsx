import React, { useState, useEffect, useRef } from 'react';
import LoadingScreen from './components/ui/LoadingScreen';
import Navbar3D from './components/ui/Navbar3D';
import HUDControls from './components/ui/HUDControls';
import SpatialHUD from './components/ui/SpatialHUD';
import WorldScene from './components/3d/WorldScene';
import { NAV_LINKS } from './data/portfolioData';

export default function App() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeZone, setActiveZone] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollContainerRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });

  // 1. Loading sequence
  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 30 + 15;
      if (current >= 100) {
        current = 100;
        setLoadProgress(100);
        clearInterval(interval);
        setTimeout(() => setIsLoaded(true), 400);
      } else {
        setLoadProgress(current);
      }
    }, 100);
    return () => clearInterval(interval);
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

    const zoneIndex = Math.min(
      NAV_LINKS.length - 1,
      Math.round(progress * NAV_LINKS.length -1)
    );
    setActiveZone(NAV_LINKS[zoneIndex].id);
  };

  // 4. Waypoint Leap
  const navigateToZone = (id) => {
    setActiveZone(id);
    const targetIdx = NAV_LINKS.findIndex((l) => l.id === id);
    if (targetIdx !== -1 && scrollContainerRef.current) {
      const targetProgress = targetIdx / (NAV_LINKS.length - 1);
      const maxScroll =
        scrollContainerRef.current.scrollHeight - scrollContainerRef.current.clientHeight;
      scrollContainerRef.current.scrollTo({
        top: targetProgress * maxScroll,
        behavior: 'smooth',
      });
    }
  };

  // 5. Arrow Key Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      const currentIdx = NAV_LINKS.findIndex((l) => l.id === activeZone);
      if ((e.key === 'ArrowDown' || e.key === 'PageDown') && currentIdx < NAV_LINKS.length - 1) {
        navigateToZone(NAV_LINKS[currentIdx + 1].id);
      } else if ((e.key === 'ArrowUp' || e.key === 'PageUp') && currentIdx > 0) {
        navigateToZone(NAV_LINKS[currentIdx - 1].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeZone]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#030407] text-white select-none">
      {/* 1. Loading sequence */}
      <LoadingScreen progress={loadProgress} isLoaded={isLoaded} />

      {/* 2. Full 3D World Canvas */}
      <WorldScene scrollProgress={scrollProgress} mouse={mouse} />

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
  );
}
