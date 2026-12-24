import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { NAV_LINKS } from '../../data/portfolioData';

export default function HUDControls({ activeZone, scrollProgress, onNavigate }) {
  const currentIdx = NAV_LINKS.findIndex((l) => l.id === activeZone);
  const currentItem = NAV_LINKS[currentIdx] || NAV_LINKS[0];

  const handlePrev = () => {
    if (currentIdx > 0) onNavigate(NAV_LINKS[currentIdx - 1].id);
  };

  const handleNext = () => {
    if (currentIdx < NAV_LINKS.length - 1) onNavigate(NAV_LINKS[currentIdx + 1].id);
  };

  return (
    <div className="fixed bottom-8 left-8 right-8 lg:left-14 lg:right-14 z-40 pointer-events-none flex items-center justify-between">
      
      {/* Left Minimal Breadcrumb */}
      <div className="pointer-events-auto flex items-center gap-2.5 bg-[#0e111a]/70 backdrop-blur-xl border border-white/[0.08] px-4 py-2 rounded-full text-xs shadow-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
        <span className="text-white font-medium">{currentItem.label}</span>
        <span className="text-slate-500 font-normal">({currentIdx + 1} of {NAV_LINKS.length})</span>
      </div>

      {/* Right Minimal Waypoint Leap Controls */}
      <div className="pointer-events-auto flex items-center gap-1.5 bg-[#0e111a]/70 backdrop-blur-xl border border-white/[0.08] p-1 rounded-full">
        <button
          onClick={handlePrev}
          disabled={currentIdx <= 0}
          className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/[0.06] disabled:opacity-25 disabled:pointer-events-none transition-colors"
          title="Previous Section"
        >
          <ChevronUp size={15} />
        </button>
        <button
          onClick={handleNext}
          disabled={currentIdx >= NAV_LINKS.length - 1}
          className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/[0.06] disabled:opacity-25 disabled:pointer-events-none transition-colors"
          title="Next Section"
        >
          <ChevronDown size={15} />
        </button>
      </div>

    </div>
  );
}
