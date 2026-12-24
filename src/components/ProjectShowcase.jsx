import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, CheckCircle2, ArrowUpRight, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';
import { PROJECTS } from '../data/portfolioData';

// Theme configurations for each project
const PROJECT_THEMES = [
  {
    glowFrom: 'rgba(139, 92, 246, 0.35)',
    glowTo: 'rgba(99, 102, 241, 0.2)',
    accentBorder: 'rgba(167, 139, 250, 0.4)',
    accentText: 'text-purple-300',
    badgeBg: 'bg-purple-500/10 border-purple-400/30 text-purple-300',
  },
  {
    glowFrom: 'rgba(59, 130, 246, 0.35)',
    glowTo: 'rgba(56, 189, 248, 0.2)',
    accentBorder: 'rgba(96, 165, 250, 0.4)',
    accentText: 'text-blue-300',
    badgeBg: 'bg-blue-500/10 border-blue-400/30 text-blue-300',
  },
  {
    glowFrom: 'rgba(6, 182, 212, 0.35)',
    glowTo: 'rgba(167, 139, 250, 0.2)',
    accentBorder: 'rgba(125, 211, 252, 0.4)',
    accentText: 'text-cyan-300',
    badgeBg: 'bg-cyan-500/10 border-cyan-400/30 text-cyan-300',
  },
];

const FALLBACK_PROJECTS = [
  {
    id: "smart-complaint-analyzer",
    number: "01",
    featured: true,
    title: "Smart Complaint Analyzer",
    badge: "Primary Featured Project",
    tagline: "AI-powered complaint classification and management system.",
    description: "An AI-assisted complaint classification and triage system built to parse incoming issue text, predict appropriate categories, and route tickets systematically.",
    technologies: ["Python", "Scikit-learn", "FastAPI", "MongoDB", "Streamlit"],
    highlights: [
      "Natural language preprocessing and feature extraction pipeline",
      "Multi-category issue classification using Scikit-learn models",
      "FastAPI backend microservice integrated with MongoDB persistence"
    ],
    githubUrl: "#",
    liveDemoUrl: "#",
    image: "/projects/complaint-analyzer.png",
  },
  {
    id: "deployhub",
    number: "02",
    featured: false,
    title: "DeployHub",
    badge: "Cloud & DevOps",
    tagline: "A platform for streamlined application deployment and management.",
    description: "A centralized platform concept designed for managing deployment lifecycles, containerized environments, and cloud hosting.",
    technologies: ["React", "Flask", "Docker", "Jenkins", "AWS"],
    highlights: [
      "React dashboard interface for deployment triggers and status logs",
      "Flask backend service coordinating build and deployment steps",
      "Containerized deployment configuration using Docker"
    ],
    githubUrl: "#",
    liveDemoUrl: "#",
    image: "/projects/deployhub.png",
  },
  {
    id: "qr-code-generator",
    number: "03",
    featured: false,
    title: "QR Code Generator",
    badge: "Web & Database Integration",
    tagline: "QR code generation and management application with database integration.",
    description: "A web utility application for generating customized QR codes with flexible payload configurations and database logging.",
    technologies: ["Python", "MySQL", "Flask", "AWS"],
    highlights: [
      "Dynamic QR code synthesis engine with custom payload parameters",
      "Relational record logging and metadata tracking with MySQL",
      "Flask application server providing RESTful endpoints"
    ],
    githubUrl: "#",
    liveDemoUrl: "#",
    image: "/projects/qr-generator.png",
  }
];

export default function ProjectShowcase() {
  const activeProjects = PROJECTS && PROJECTS.length > 0 ? PROJECTS : FALLBACK_PROJECTS;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [imageErrors, setImageErrors] = useState({});
  const cardRef = useRef(null);

  // Safe index bounds calculation
  const safeIndex = Math.max(0, Math.min(currentIndex, activeProjects.length - 1));
  const currentProject = activeProjects[safeIndex] || activeProjects[0];
  const theme = PROJECT_THEMES[safeIndex % PROJECT_THEMES.length] || PROJECT_THEMES[0];

  // Mouse Parallax for Screenshot Frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 120, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const nextProject = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % activeProjects.length);
  };

  const prevProject = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + activeProjects.length) % activeProjects.length);
  };

  const goToProject = (index) => {
    setDirection(index > safeIndex ? 1 : -1);
    setCurrentIndex(Math.max(0, Math.min(index, activeProjects.length - 1)));
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextProject();
      if (e.key === 'ArrowLeft') prevProject();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProjects.length]);

  // Transition variants
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
      scale: 0.97,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    exit: (dir) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      scale: 0.97,
      transition: {
        duration: 0.35,
        ease: [0.7, 0, 0.84, 0],
      },
    }),
  };

  return (
    <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-8 py-4 flex flex-col justify-between select-none">
      
      {/* 1. Header Bar: Counter & Eyebrow */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono tracking-widest text-purple-300 uppercase">
            04 / PROJECTS
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-500" />
          <span className="text-xs text-slate-400 font-normal">
            Cinematic Product Showcase
          </span>
        </div>
        
        {/* Project Counter */}
        <div className="flex items-center gap-2 text-sm font-mono font-medium">
          <span className="text-white text-base font-bold">0{safeIndex + 1}</span>
          <span className="text-slate-500">/</span>
          <span className="text-slate-400">0{activeProjects.length}</span>
        </div>
      </div>

      {/* 2. Main Showcase Stage */}
      <div className="relative min-h-[480px] lg:min-h-[500px] flex items-center justify-center">
        
        {/* Background Atmosphere Glow */}
        <div className="absolute inset-0 -z-10 pointer-events-none flex items-center justify-center">
          <div
            className="w-[620px] h-[360px] rounded-full blur-[130px] opacity-60 transition-all duration-1000"
            style={{
              background: `radial-gradient(circle, ${theme.glowFrom} 0%, ${theme.glowTo} 100%)`,
            }}
          />
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentProject.id || safeIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pointer-events-auto"
          >
            
            {/* LEFT / TOP: 3D Screenshot Glass Frame (7 Cols) */}
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="lg:col-span-7 flex justify-center"
              style={{ perspective: 1200 }}
            >
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative w-full max-w-[620px] aspect-[16/10] rounded-[24px] p-2 bg-[#090b14]/90 border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl group transition-all duration-300"
              >
                {/* Browser Chrome Header */}
                <div className="w-full px-4 py-2 rounded-t-[18px] bg-[#0f121d] border-b border-white/[0.06] flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 bg-white/[0.03] px-3 py-0.5 rounded-full border border-white/[0.05]">
                    priyanka.ai/{currentProject.id || 'project'}
                  </div>
                  <div className="w-10" />
                </div>

                {/* Screenshot Display */}
                <div className="relative w-full h-[calc(100%-32px)] rounded-[16px] overflow-hidden bg-[#070912] flex items-center justify-center">
                  {!imageErrors[currentProject.id] ? (
                    <img
                      src={currentProject.image}
                      alt={currentProject.title}
                      onError={() =>
                        setImageErrors((prev) => ({ ...prev, [currentProject.id]: true }))
                      }
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0c0e18] to-[#060810] text-center p-6 border border-white/5">
                      <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-400/20 flex items-center justify-center mb-3 text-purple-300">
                        <Layers size={26} />
                      </div>
                      <div className="font-heading font-medium text-base text-white">
                        {currentProject.title}
                      </div>
                      <div className="text-xs text-purple-300/80 font-mono mt-1">
                        PROJECT PREVIEW
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 max-w-xs">
                        {currentProject.tagline}
                      </div>
                    </div>
                  )}

                  {/* Soft Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060810]/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </motion.div>
            </div>

            {/* RIGHT / BOTTOM: Project Details & Meta (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col items-start text-left">
              
              {/* Badge */}
              <div className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-medium mb-3 backdrop-blur-md ${theme.badgeBg}`}>
                <Sparkles size={12} />
                <span>{currentProject.badge || 'Featured Showcase'}</span>
              </div>

              {/* Title */}
              <h3 className="font-heading font-semibold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-1.5">
                {currentProject.title}
              </h3>

              {/* Tagline */}
              <div className={`text-xs sm:text-sm font-medium mb-3 ${theme.accentText}`}>
                {currentProject.tagline}
              </div>

              {/* Description */}
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-5 font-normal">
                {currentProject.description}
              </p>

              {/* Highlights List */}
              <div className="space-y-2 mb-5 w-full bg-white/[0.02] border border-white/[0.06] rounded-2xl p-3.5">
                {(currentProject.highlights || []).map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 size={14} className="text-purple-400 mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Tech Chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                {(currentProject.technologies || []).map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-normal text-slate-200 transition-all hover:bg-white/[0.08] hover:border-purple-400/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <a
                  href={currentProject.githubUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs py-2.5 px-5"
                >
                  <GithubIcon size={14} />
                  <span>View Repository</span>
                </a>
                <a
                  href={currentProject.liveDemoUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-xs py-2.5 px-5"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

            </div>

          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3. Bottom Controls Bar: Arrows + Progress Dots + Thumbnail Strip */}
      <div className="mt-6 pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
        
        {/* Previous / Next Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={prevProject}
            aria-label="Previous project"
            className="w-9 h-9 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] flex items-center justify-center text-white transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ChevronLeft size={17} />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {activeProjects.map((p, idx) => (
              <button
                key={p.id || idx}
                onClick={() => goToProject(idx)}
                aria-label={`Go to project ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === safeIndex
                    ? 'w-8 bg-purple-400 shadow-[0_0_12px_rgba(167,139,250,0.6)]'
                    : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextProject}
            aria-label="Next project"
            className="w-9 h-9 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] flex items-center justify-center text-white transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ChevronRight size={17} />
          </button>
        </div>

        {/* Thumbnail Strip */}
        <div className="flex items-center gap-2.5">
          {activeProjects.map((proj, idx) => (
            <button
              key={proj.id || idx}
              onClick={() => goToProject(idx)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs text-left transition-all duration-300 cursor-pointer ${
                idx === safeIndex
                  ? 'bg-purple-500/15 border-purple-400/40 text-white shadow-[0_4px_20px_rgba(167,139,250,0.2)]'
                  : 'bg-white/[0.02] border-white/[0.06] text-slate-400 hover:bg-white/[0.06] hover:text-slate-200'
              }`}
            >
              <span className="font-mono text-[11px] opacity-70">0{idx + 1}</span>
              <span className="font-medium text-xs truncate max-w-[110px]">
                {proj.title}
              </span>
            </button>
          ))}
        </div>

      </div>

    </div>
  );
}
