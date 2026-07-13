/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ChallengeType, DedicationLevel } from '../types';
import { generateActionBlueprint } from '../data';
import { Dumbbell, ShieldAlert, Award, Compass, Sparkles, Send, FileText, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface ActionPlannerProps {
  onBlueprintGenerated: (programId: string, notes: string) => void;
}

export default function ActionPlanner({ onBlueprintGenerated }: ActionPlannerProps) {
  const [challenge, setChallenge] = useState<ChallengeType>('focus');
  const [dedication, setDedication] = useState<DedicationLevel>('moderate');
  const [blueprint, setBlueprint] = useState<ReturnType<typeof generateActionBlueprint> | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [applied, setApplied] = useState(false);

  const challenges: { key: ChallengeType; label: string; desc: string; icon: any }[] = [
    {
      key: 'focus',
      label: 'Focus & Direction',
      desc: 'Struggling with screens, laziness, or emotional control (Ideal for youth).',
      icon: Compass,
    },
    {
      key: 'confidence',
      label: 'Confidence & Respect',
      desc: 'Seeking physical boundaries, self-defense, or self-respect.',
      icon: ShieldAlert,
    },
    {
      key: 'conditioning',
      label: 'Athletic Performance',
      desc: 'Looking to build elite fighter stamina and serious strength.',
      icon: Dumbbell,
    },
    {
      key: 'stress',
      label: 'Executive Stress Relief',
      desc: 'High-pressure job causing burnout, brain-fog, or tension.',
      icon: Award,
    },
  ];

  const dedicationLevels: { key: DedicationLevel; label: string; hours: string; bg: string }[] = [
    { key: 'light', label: 'Tactical Baseline', hours: '1-3 hrs / wk', bg: 'bg-[#1a1a1a]' },
    { key: 'moderate', label: 'Disciplined Growth', hours: '4-6 hrs / wk', bg: 'bg-brand-gold/5' },
    { key: 'intensive', label: 'Elite Transformation', hours: '7+ hrs / wk', bg: 'bg-brand-gold/10' },
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setApplied(false);
    setTimeout(() => {
      const plan = generateActionBlueprint(challenge, dedication);
      setBlueprint(plan);
      setIsGenerating(false);
      // Scroll to blueprint output smoothly after short delay
      setTimeout(() => {
        document.getElementById('blueprint-output')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }, 700);
  };

  const handleApplyToBooking = () => {
    if (!blueprint) return;
    
    // Map challenge to equivalent program
    let programId = 'youth-mentorship';
    if (blueprint.challenge === 'conditioning') programId = 'athletic-conditioning';
    else if (blueprint.challenge === 'stress' || blueprint.challenge === 'confidence') programId = 'elite-boxing';

    const notes = `Pre-loaded from Discipline Planner Blueprint:\n- Challenge Area: ${blueprint.focusTitle}\n- Dedication Intent: ${blueprint.dedication === 'intensive' ? 'Elite Transformation (7+ hrs/wk)' : blueprint.dedication === 'moderate' ? 'Disciplined Growth (4-6 hrs/wk)' : 'Tactical Baseline (1-3 hrs/wk)'}`;
    
    onBlueprintGenerated(programId, notes);
    setApplied(true);
    
    // Scroll to contact form
    setTimeout(() => {
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  };

  return (
    <section id="planner" className="py-24 bg-brand-gray/30 border-y border-gray-900 relative">
      <div className="absolute top-10 left-10 w-48 h-48 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-gold font-mono text-xs uppercase tracking-[0.25em] font-semibold">
            Interactive Diagnostics
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            THE DISCIPLINE ACTION PLANNER
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto mt-6 mb-4" />
          <p className="text-gray-400 font-sans text-lg sm:text-xl leading-relaxed">
            Jacques Breedt does not believe in generic workouts. Diagnose your primary bottleneck, choose your daily dedication level, and instantly generate an actionable character and physical blueprint.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Interactive Form Controls */}
          <div className="lg:col-span-5 space-y-8 bg-brand-dark/80 border border-gray-800 rounded-2xl p-6 sm:p-8">
            {/* Step 1 */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-brand-gold font-black bg-brand-gold/10 w-7 h-7 rounded flex items-center justify-center border border-brand-gold/20 text-sm">
                  01
                </span>
                <h3 className="font-display font-extrabold text-white text-lg uppercase tracking-wider">
                  Select Primary Challenge
                </h3>
              </div>
              
              <div className="space-y-3">
                {challenges.map((c) => {
                  const Icon = c.icon;
                  const isSelected = challenge === c.key;
                  return (
                    <button
                      key={c.key}
                      onClick={() => setChallenge(c.key)}
                      className={`w-full flex items-start gap-4 p-4 rounded-xl text-left transition-all ${
                        isSelected
                          ? 'bg-[#181818] border-2 border-brand-gold shadow-[0_0_15px_rgba(212,175,55,0.1)]'
                          : 'bg-[#141414] border border-gray-800 hover:border-gray-700 hover:bg-[#181818]'
                      }`}
                      id={`planner-challenge-${c.key}`}
                    >
                      <div className={`p-2.5 rounded-lg shrink-0 mt-0.5 ${isSelected ? 'bg-brand-gold text-black' : 'bg-brand-gray text-gray-400'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className={`block font-display font-bold text-sm uppercase tracking-wide ${isSelected ? 'text-brand-gold' : 'text-white'}`}>
                          {c.label}
                        </span>
                        <span className="block text-xs text-gray-400 font-sans mt-1 leading-normal">
                          {c.desc}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-brand-gold font-black bg-brand-gold/10 w-7 h-7 rounded flex items-center justify-center border border-brand-gold/20 text-sm">
                  02
                </span>
                <h3 className="font-display font-extrabold text-white text-lg uppercase tracking-wider">
                  Select Weekly Dedication
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {dedicationLevels.map((d) => {
                  const isSelected = dedication === d.key;
                  return (
                    <button
                      key={d.key}
                      onClick={() => setDedication(d.key)}
                      className={`p-4 rounded-xl text-center border transition-all flex flex-col items-center justify-center ${
                        isSelected
                          ? `${d.bg} border-brand-gold text-white`
                          : 'bg-[#141414] border-gray-800 text-gray-400 hover:border-gray-700 hover:text-white'
                      }`}
                      id={`planner-dedication-${d.key}`}
                    >
                      <span className={`block text-xs uppercase tracking-wider font-mono font-bold ${isSelected ? 'text-brand-gold' : 'text-gray-400'}`}>
                        {d.label}
                      </span>
                      <span className="block font-display font-extrabold text-sm mt-1 text-white">
                        {d.hours}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Trigger */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full bg-brand-gold hover:bg-brand-gold-hover disabled:bg-brand-gold/50 disabled:cursor-not-allowed text-black font-display font-black text-sm uppercase tracking-widest py-4 rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(212,175,55,0.15)] transition-all"
              id="generate-blueprint-btn"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>FORGING BLUEPRINT...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>GENERATE INDIVIDUAL BLUEPRINT</span>
                </>
              )}
            </button>
          </div>

          {/* Blueprint Display Screen */}
          <div className="lg:col-span-7 flex flex-col justify-center h-full min-h-[400px]">
            {blueprint ? (
              <motion.div
                id="blueprint-output"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="bg-[#121212] border-2 border-brand-gold/30 rounded-2xl overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.5)] flex flex-col"
              >
                {/* Certificate/Document Header */}
                <div className="bg-[#181818] border-b border-brand-gold/20 p-6 sm:p-8 text-center relative">
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 bg-brand-gold/10 border border-brand-gold/25 rounded text-[10px] font-mono font-bold text-brand-gold uppercase">
                    <FileText className="w-3.5 h-3.5" />
                    Custom Blueprint
                  </div>
                  <span className="block font-mono text-[10px] tracking-[0.3em] uppercase text-brand-gold font-bold mb-1">
                    Jacques Breedt Coaching System
                  </span>
                  <h4 className="text-xl sm:text-2xl font-display font-black text-white uppercase tracking-wider">
                    INDIVIDUAL DISCIPLINE BLUEPRINT
                  </h4>
                </div>

                {/* Certificate Body */}
                <div className="p-6 sm:p-8 space-y-6 flex-1 text-left">
                  
                  {/* Focus Title */}
                  <div>
                    <span className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                      Diagnosed Focus Protocol
                    </span>
                    <span className="block font-display font-black text-lg text-brand-gold uppercase mt-0.5">
                      {blueprint.focusTitle}
                    </span>
                  </div>

                  {/* Quote Banner */}
                  <div className="p-4 bg-brand-gray/40 border-l-2 border-brand-gold italic font-sans text-sm text-gray-300">
                    "{blueprint.philosophyQuote}"
                  </div>

                  {/* Core Habits Block */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="p-4 bg-brand-gray/30 rounded-lg border border-gray-800">
                      <span className="block text-[9px] uppercase tracking-wider font-mono text-brand-gold font-bold">
                        Daily Mental Habit
                      </span>
                      <p className="text-gray-300 font-sans text-xs sm:text-sm mt-1.5 leading-relaxed">
                        {blueprint.mentalHabit}
                      </p>
                    </div>

                    <div className="p-4 bg-brand-gray/30 rounded-lg border border-gray-800">
                      <span className="block text-[9px] uppercase tracking-wider font-mono text-brand-gold font-bold">
                        Target Physical Drill
                      </span>
                      <p className="text-gray-300 font-sans text-xs sm:text-sm mt-1.5 leading-relaxed">
                        {blueprint.physicalRoutine}
                      </p>
                    </div>
                  </div>

                  {/* Jacques's Mentorship Insight */}
                  <div className="pt-4 border-t border-gray-900">
                    <span className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                      Jacques's Direct Command
                    </span>
                    <p className="text-white font-sans text-sm mt-1 italic leading-relaxed">
                      "{blueprint.mentorshipAdvice}"
                    </p>
                  </div>

                  {/* Weekly Calendar Schedule */}
                  <div>
                    <span className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2">
                      Weekly Execution Schedule
                    </span>
                    <div className="space-y-1.5 font-mono text-xs text-gray-300">
                      {blueprint.weeklyPlan.map((dayPlan, i) => (
                        <div key={i} className="flex gap-2.5 items-center p-2 bg-brand-dark/40 rounded border border-gray-900">
                          <span className="text-brand-gold font-black shrink-0">✓</span>
                          <span>{dayPlan}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Conversion Trigger Footer */}
                <div className="p-5 bg-[#141414] border-t border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left">
                    <span className="block text-xs text-gray-400 font-sans">
                      Take the ultimate next step.
                    </span>
                    <span className="block text-sm font-display font-extrabold text-white">
                      Execute this plan 1-on-1 with Jacques.
                    </span>
                  </div>
                  
                  <button
                    onClick={handleApplyToBooking}
                    className={`w-full sm:w-auto px-5 py-3 rounded-lg font-display font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                      applied
                        ? 'bg-emerald-500 text-white'
                        : 'bg-brand-gold text-black hover:bg-brand-gold-hover'
                    }`}
                    id="apply-to-booking-btn"
                  >
                    {applied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Plan Locked Below</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Lock Plan & Book Session</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="border border-dashed border-gray-800 rounded-2xl p-8 text-center flex flex-col items-center justify-center text-gray-500 h-full py-16 bg-[#141414]/30">
                <FileText className="w-12 h-12 text-gray-600 mb-4 animate-bounce" />
                <h4 className="font-display font-extrabold text-white text-lg uppercase tracking-wider mb-2">
                  No Blueprint Forged Yet
                </h4>
                <p className="max-w-xs text-sm font-sans text-gray-400 leading-relaxed">
                  Input your primary focus challenge and dedication level on the left to generate your custom-tailored discipline roadmap instantly.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
