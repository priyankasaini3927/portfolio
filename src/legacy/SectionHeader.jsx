import React from 'react';
import { motion } from 'motion/react';

export default function SectionHeader({ number, eyebrow, title, subtitle }) {
  return (
    <div className="mb-14">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs font-semibold tracking-wider text-purple-400 bg-purple-950/40 border border-purple-500/20 px-2.5 py-1 rounded-md">
          {number}
        </span>
        <span className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-cyan-400">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading tracking-tight text-white mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-400 max-w-2xl text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
