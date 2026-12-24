import React, { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Ring, Torus } from '@react-three/drei';
import * as THREE from 'three';
import { Mail, Send, Copy, Check, Sparkles, ArrowUpRight, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../Icons';
import { PERSONAL_INFO } from '../../../data/portfolioData';

export default function ContactZone({ onNavigate }) {
  const gatewayRing1 = useRef();
  const gatewayRing2 = useRef();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  useFrame((state, delta) => {
    if (gatewayRing1.current) gatewayRing1.current.rotation.z += delta * 0.15;
    if (gatewayRing2.current) gatewayRing2.current.rotation.z -= delta * 0.1;
  });

  return (
    <group position={[0, 0, -175]}>
      {/* 1. Giant 3D AI Energy Gateway Behind Content */}
      <group position={[0, 0, -6]}>
        <Torus ref={gatewayRing1} args={[5.2, 0.08, 16, 100]}>
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#7c3aed"
            emissiveIntensity={2.5}
            roughness={0.2}
          />
        </Torus>
        <Torus ref={gatewayRing2} args={[6.8, 0.05, 16, 100]}>
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#06b6d4"
            emissiveIntensity={2.0}
            roughness={0.2}
          />
        </Torus>
      </group>

      {/* 2. Floating Finale Interface Panel */}
      <Html
        position={[0, 0, 0]}
        center
        transform
        distanceFactor={4.6}
        className="w-[840px] select-none pointer-events-auto"
      >
        <div className="rounded-[36px] bg-gradient-to-br from-[#0c0f24]/95 via-[#070914]/95 to-[#080d22]/95 border border-purple-500/40 p-10 sm:p-14 shadow-[0_30px_100px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
          <div className="grid grid-cols-12 gap-10 items-center">
            
            {/* Left Column (7 Cols) */}
            <div className="col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/70 border border-purple-500/40 text-purple-300 font-mono text-xs shadow-sm">
                <Sparkles size={13} className="text-cyan-400" />
                <span>SPATIAL_AREA_08 // FINALE GATEWAY</span>
              </div>

              <h2 className="text-4xl font-heading font-bold text-white leading-tight">
                LET'S BUILD SOMETHING INTELLIGENT.
              </h2>

              <p className="text-slate-300 text-sm leading-relaxed font-normal">
                Have an idea, project, opportunity, or interesting problem? Whether you are looking for an AI/ML intern or want to discuss automation pipelines, I'd love to connect.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <div className="px-4 py-2.5 rounded-2xl bg-black/50 border border-white/[0.08] font-mono text-xs text-purple-200 flex items-center gap-2">
                  <Mail size={14} className="text-cyan-400" />
                  <span>{PERSONAL_INFO.email}</span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="px-4 py-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <Check size={13} className="text-emerald-400" />
                      <span className="text-emerald-400 font-medium">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: High-Finish Action Grid (5 Cols) */}
            <div className="col-span-5 flex flex-col gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="btn-primary w-full justify-between py-3 px-4 text-xs font-medium"
              >
                <div className="flex items-center gap-2.5">
                  <Send size={16} />
                  <span>Send Direct Email</span>
                </div>
                <ArrowUpRight size={15} />
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full justify-between py-2.5 px-4 text-xs font-mono"
              >
                <div className="flex items-center gap-2.5">
                  <GithubIcon size={15} className="text-purple-400" />
                  <span>GitHub Profile</span>
                </div>
                <span className="text-slate-400 text-xs">↗</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full justify-between py-2.5 px-4 text-xs font-mono"
              >
                <div className="flex items-center gap-2.5">
                  <LinkedinIcon size={15} className="text-cyan-400" />
                  <span>LinkedIn Network</span>
                </div>
                <span className="text-slate-400 text-xs">↗</span>
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full justify-between py-2.5 px-4 text-xs font-mono"
              >
                <div className="flex items-center gap-2.5">
                  <FileText size={15} className="text-slate-400" />
                  <span>Resume PDF</span>
                </div>
                <span className="text-slate-400 text-xs">↗</span>
              </a>
            </div>

          </div>

          <div className="mt-8 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-slate-500">
            <span>© 2026 Priyanka • AI/ML + Automation</span>
            <button
              onClick={() => onNavigate('home')}
              className="text-purple-400 hover:text-cyan-300 transition-colors"
            >
              ↑ Return to Hero Core
            </button>
          </div>
        </div>
      </Html>
    </group>
  );
}
