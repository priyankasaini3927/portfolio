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
  const settleTimeoutRef = useRef(null);
  const isTouchActiveRef = useRef(false);

  useEffect(() => {
    activeZoneRef.current = activeZone;
  }, [activeZone]);

  useEffect(() => {
    return () => {
      if (settleTimeoutRef.current !== null) {
        clearTimeout(settleTimeoutRef.current);
      }
    };
  }, []);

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

  // 3. Scroll progress calculation & natural section settling
  const scheduleSettle = useCallback(() => {
    if (settleTimeoutRef.current !== null) {
      clearTimeout(settleTimeoutRef.current);
    }

    settleTimeoutRef.current = setTimeout(() => {
      settleTimeoutRef.current = null;
      if (isTouchActiveRef.current || !scrollContainerRef.current) return;

      const el = scrollContainerRef.current;
      const maxScroll = el.scrollHeight - el.clientHeight;
      if (maxScroll <= 0) return;

      const maxIndex = Math.max(0, NAV_LINKS.length - 1);
      if (maxIndex === 0) return;

      const progress = Math.max(0, Math.min(1, el.scrollTop / maxScroll));
      const nearestIdx = Math.max(0, Math.min(maxIndex, Math.round(progress * maxIndex)));
      const targetTop = (nearestIdx / maxIndex) * maxScroll;

      if (Math.abs(el.scrollTop - targetTop) <= 1.5) return;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollTo({
        top: targetTop,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }, 180);
  }, []);

  const handleScroll = (e) => {
    const el = e.target;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) return;

    const progress = Math.max(0, Math.min(1, el.scrollTop / maxScroll));
    setScrollProgress(progress);

    const maxIndex = Math.max(0, NAV_LINKS.length - 1);
    const zoneIndex = Math.max(0, Math.min(maxIndex, Math.round(progress * maxIndex)));
    const targetZone = NAV_LINKS[zoneIndex];
    if (targetZone && targetZone.id !== activeZoneRef.current) {
      setActiveZone(targetZone.id);
    }

    scheduleSettle();
  };

  // 4. Waypoint Leap
  const navigateToZone = useCallback((id) => {
    const targetIdx = NAV_LINKS.findIndex((l) => l.id === id);
    if (targetIdx === -1) return;

    if (settleTimeoutRef.current !== null) {
      clearTimeout(settleTimeoutRef.current);
      settleTimeoutRef.current = null;
    }

    setActiveZone(id);
    if (scrollContainerRef.current) {
      const maxIndex = Math.max(1, NAV_LINKS.length - 1);
      const targetProgress = NAV_LINKS.length <= 1 ? 0 : targetIdx / maxIndex;
      const maxScroll =
        scrollContainerRef.current.scrollHeight - scrollContainerRef.current.clientHeight;
      if (maxScroll > 0) {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        scrollContainerRef.current.scrollTo({
          top: targetProgress * maxScroll,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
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

  // 6. Forward wheel/trackpad events from HUD overlays to the spatial scroll driver
  useEffect(() => {
    const handleWheel = (e) => {
      const container = scrollContainerRef.current;
      if (!container) return;

      // If the event is already directly on the scroll container, let native scrolling handle it
      if (e.target === container) return;

      // Allow inner scrollable elements (e.g. terminal history) to scroll if they have overflow
      let el = e.target instanceof Element ? e.target : null;
      while (el && el !== document.body) {
        if (el === container) break;
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight) {
          const canScrollUp = e.deltaY < 0 && el.scrollTop > 0;
          const canScrollDown = e.deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1;
          if (canScrollUp || canScrollDown) return;
        }
        el = el.parentElement;
      }

      if (e.deltaY !== 0) {
        container.scrollTop += e.deltaY;
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-screen h-dvh overflow-hidden bg-[#030407] text-white">
      {/* 1. Loading sequence */}
      <LoadingScreen progress={loadProgress} isLoaded={isLoaded} />

        {/* 2. Full 3D World Canvas (deferred until loading sequence completes) */}
        {isLoaded && (
          <ErrorBoundary
            fallbackTitle="3D Spatial Scene Unavailable"
            fallbackMessage="The WebGL 3D environment could not be rendered on this device. All portfolio sections remain accessible."
          >
            <Suspense fallback={<div className="fixed inset-0 w-full h-full z-0 bg-[#07080c]" />}>
              <WorldScene scrollProgress={scrollProgress} mouse={mouse} />
            </Suspense>
          </ErrorBoundary>
        )}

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
        onTouchStart={() => {
          isTouchActiveRef.current = true;
          if (settleTimeoutRef.current !== null) {
            clearTimeout(settleTimeoutRef.current);
            settleTimeoutRef.current = null;
          }
        }}
        onTouchEnd={() => {
          isTouchActiveRef.current = false;
          scheduleSettle();
        }}
        onTouchCancel={() => {
          isTouchActiveRef.current = false;
          scheduleSettle();
        }}
        className="fixed inset-0 z-10 overflow-y-auto pointer-events-auto custom-scroll-driver"
      >
        <div className="h-[750vh] w-full pointer-events-none" />
      </div>
      </div>
    </MotionConfig>
  );
}
