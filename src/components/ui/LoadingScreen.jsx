import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function LoadingScreen({ progress, isLoaded }) {
  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[999] bg-[#07080c] flex flex-col items-center justify-center p-6 select-none overflow-hidden"
        >
          {/* Subtle Ambient Light */}
          <div className="absolute w-[450px] h-[450px] rounded-full bg-purple-600/6 blur-[130px] pointer-events-none" />

          {/* Minimal Loading Capsule */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-sm">
            
            {/* Luminous Logo Orb */}
            <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-400/20 flex items-center justify-center text-purple-300 mb-6 shadow-[0_0_30px_rgba(167,139,250,0.15)]">
              <Sparkles size={18} />
            </div>

            <div className="font-heading font-medium text-lg text-white mb-1 tracking-tight">
              Priyanka Saini
            </div>
            {/* <div className="font-normal text-xs text-slate-400 mb-6">
              AI / ML Engineer & Automation
            </div> */}

            {/* Minimal Progress Line */}
            <div className="w-48 bg-white/[0.06] rounded-full h-1 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
