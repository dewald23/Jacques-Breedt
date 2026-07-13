/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { philosophyPillars } from '../data';
import { Shield, Award, Sparkles, Flame, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Philosophy() {
  const [activePillarId, setActivePillarId] = useState(philosophyPillars[0].id);

  const activePillar = philosophyPillars.find((p) => p.id === activePillarId) || philosophyPillars[0];

  const getIcon = (id: string) => {
    switch (id) {
      case 'discipline':
        return <Flame className="w-5 h-5 text-brand-gold" />;
      case 'character':
        return <Shield className="w-5 h-5 text-brand-gold" />;
      case 'resilience':
        return <Award className="w-5 h-5 text-brand-gold" />;
      default:
        return <Sparkles className="w-5 h-5 text-brand-gold" />;
    }
  };

  return (
    <section id="philosophy" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block following AIDA (Interest Builder) */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-gold font-mono text-xs uppercase tracking-[0.25em] font-semibold">
            The Core Value Proposition
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            BEYOND THE RING: THE CODE OF DISCIPLINE
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto mt-6 mb-4" />
          <p className="text-gray-400 font-sans text-lg sm:text-xl leading-relaxed">
            Boxing is simply the medium. The real workout is shaping character. We construct resilient, high-integrity individuals ready to command their lives with strength, respect, and zero excuses.
          </p>
        </div>

        {/* Interactive Tabbed Panel */}
        <div className="bg-brand-gray/50 border border-brand-gold/10 rounded-2xl p-6 sm:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.3)] backdrop-blur-sm">
          
          {/* Tab buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10 border-b border-gray-800 pb-6">
            {philosophyPillars.map((pillar) => {
              const isActive = pillar.id === activePillarId;
              return (
                <button
                  key={pillar.id}
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`flex items-center gap-3 px-6 py-4 rounded-xl text-left transition-all duration-300 ${
                    isActive
                      ? 'bg-brand-gold text-black font-extrabold shadow-[0_4px_20px_rgba(212,175,55,0.15)] scale-[1.02]'
                      : 'bg-brand-dark/50 hover:bg-[#252525] border border-gray-800 text-gray-300 hover:text-white'
                  }`}
                  id={`tab-btn-${pillar.id}`}
                >
                  <div className={`p-2 rounded-lg ${isActive ? 'bg-black/10' : 'bg-brand-gray'}`}>
                    {getIcon(pillar.id)}
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider opacity-65 font-semibold">
                      Pillar
                    </span>
                    <span className="block font-display font-bold text-sm tracking-wide">
                      {pillar.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dynamic Content Pane with Smooth Entry */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12"
            >
              {/* Highlight Column */}
              <div className="lg:col-span-2 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 bg-brand-gold/10 text-brand-gold text-xs font-mono font-bold tracking-widest uppercase rounded border border-brand-gold/20 mb-4">
                    Jacques's Philosophy
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white uppercase tracking-tight leading-none mb-3">
                    {activePillar.title}
                  </h3>
                  <p className="text-brand-gold font-mono italic text-sm tracking-wide mb-6">
                    "{activePillar.tagline}"
                  </p>
                  <p className="text-gray-300 font-sans leading-relaxed text-base sm:text-lg">
                    {activePillar.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-800 hidden lg:block">
                  <div className="flex items-center gap-3 text-sm text-gray-400 font-mono">
                    <CheckCircle className="w-4 h-4 text-brand-gold" />
                    <span>Real growth is earned daily.</span>
                  </div>
                </div>
              </div>

              {/* Core Execution Bullet Points */}
              <div className="lg:col-span-3 space-y-5">
                <span className="block text-xs font-mono uppercase text-gray-400 tracking-[0.2em] mb-3">
                  Tactical Focus Points:
                </span>
                {activePillar.keyPoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-brand-dark/40 hover:bg-brand-dark/70 rounded-xl border border-gray-800 hover:border-brand-gold/25 transition-all duration-300 group"
                  >
                    <div className="flex gap-4 items-start">
                      <div className="font-mono text-brand-gold font-black text-lg bg-brand-gold/5 w-8 h-8 rounded-lg flex items-center justify-center border border-brand-gold/10 shrink-0 group-hover:bg-brand-gold group-hover:text-black transition-all">
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                      <div>
                        <h4 className="font-display font-extrabold text-white text-base tracking-wide uppercase mb-1">
                          {point.title}
                        </h4>
                        <p className="text-gray-400 font-sans text-sm leading-relaxed">
                          {point.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
