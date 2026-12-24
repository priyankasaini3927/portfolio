import React from 'react';
import { motion } from 'motion/react';
import { FileText, ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Icons';
import HeroPhotoCard from './HeroPhotoCard';
import NetworkGlobe from './NetworkGlobe';
import { PERSONAL_INFO } from '../../data/portfolioData';

export default function Hero({ onNavigate }) {
  return (
    <section className="relative min-h-screen w-full bg-[#050816] text-white pt-28 pb-16 px-6 sm:px-12 lg:px-20 overflow-hidden flex items-center justify-center">
      
      {/* Network Globe in background (top-right cropped) */}
      <div className="absolute -top-10 -right-24 z-0 pointer-events-none opacity-85 hidden sm:block">
        <NetworkGlobe />
      </div>

      {/* Main Grid Layout */}
      <div className="relative z-10 w-full max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* ================= LEFT COLUMN: TEXT & CTAs ================= */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">

          {/* Greeting (small & subtle) */}
          <p className="font-mono text-sm sm:text-base text-[#a78bfa]/90 tracking-wide mb-2">
            {PERSONAL_INFO.heroHeading}
          </p>

          {/* Name — primary visual focus */}
          <h1 className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] tracking-tight leading-[1.03] mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a78bfa] via-[#7c6cff] to-[#60a5fa]">
              {PERSONAL_INFO.heroName}
            </span>
          </h1>

          {/* Main Headline — bold white, smaller than name */}
          <h2 className="font-heading font-bold text-xl sm:text-2xl lg:text-3xl text-white tracking-tight leading-snug mb-5">
            {PERSONAL_INFO.heroHeadline}
          </h2>

          {/* Primary & Secondary Role Badges */}
          <div className="flex flex-wrap items-center gap-2.5 mb-6">
            <span className="px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium bg-[#7c5cff]/20 border border-[#7c5cff]/40 text-[#c4b5fd]">
              {PERSONAL_INFO.primaryRole}
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium bg-[#3b82f6]/15 border border-[#60a5fa]/35 text-[#93c5fd]">
              {PERSONAL_INFO.secondaryRole}
            </span>
          </div>

          {/* Supporting Paragraph */}
          <p className="text-[#b4bbd8] text-base sm:text-lg leading-relaxed max-w-lg font-normal mb-8">
            {PERSONAL_INFO.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <button
              onClick={() => onNavigate && onNavigate('projects')}
              className="h-12 px-7 rounded-full text-white font-medium text-sm inline-flex items-center gap-2 cursor-pointer transition-all duration-300 hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-[#7c5cff] focus:ring-offset-2 focus:ring-offset-[#050816]"
              style={{
                background: 'linear-gradient(135deg, #7c5cff 0%, #5a3dff 50%, #3b82f6 100%)',
                boxShadow: '0 10px 40px rgba(99, 102, 241, 0.45)',
              }}
            >
              <span>Explore Projects</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => onNavigate && onNavigate('contact')}
              className="h-12 px-7 rounded-full text-white font-medium text-sm inline-flex items-center justify-center border-[1.5px] border-[#7c5cff] bg-transparent hover:bg-[#7c5cff]/15 cursor-pointer transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#7c5cff] focus:ring-offset-2 focus:ring-offset-[#050816]"
            >
              Let's Connect
            </button>
          </div>

          {/* Social Links Row */}
          <div className="flex items-center gap-5 pt-2">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-white hover:text-[#a78bfa] transition-transform duration-300 hover:-translate-y-1"
            >
              <GithubIcon size={24} />
            </a>

            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white hover:text-[#60a5fa] transition-transform duration-300 hover:-translate-y-1"
            >
              <LinkedinIcon size={24} />
            </a>

            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white hover:text-[#c4b5fd] transition-transform duration-300 hover:-translate-y-1"
            >
              <FileText size={24} />
              <span className="text-sm font-medium">Resume</span>
            </a>
          </div>
        </div>

        {/* ================= RIGHT COLUMN: 3D PHOTO CARD ================= */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <HeroPhotoCard />
        </div>

      </div>
    </section>
  );
}
