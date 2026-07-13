/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Program, PhilosophyPillar, Testimonial, ActionPlan, ChallengeType, DedicationLevel } from './types';

export const programs: Program[] = [
  {
    id: 'youth-mentorship',
    title: 'Youth Mentorship & Character',
    subtitle: 'Building strong minds and respectful leaders.',
    description: 'Designed for teenagers and young adults struggling with focus, direction, boundaries, or confidence. Through physical boxing drills, personal goal-setting, and steady guidance, we forge resilient, respectful characters ready for life’s challenges.',
    benefits: [
      'Build authentic confidence and emotional control',
      'Learn physical boundaries and self-defense skills',
      'Develop genuine respect for self, family, and peers',
      'Replace screen-addicted habits with physical excellence'
    ],
    target: 'Ages 12 - 21 & Parents seeking a strong positive role model.',
    imageUrl: 'https://images.unsplash.com/photo-1544033527-b192daee1f5b?auto=format&fit=crop&q=80&w=800&h=600'
  },
  {
    id: 'elite-boxing',
    title: 'Elite One-on-One Boxing',
    subtitle: 'Technical ring mastery & athletic intelligence.',
    description: 'A deeply personal coaching program focused on pure sweet science mechanics. From precise footwork and guard integrity to counter-punching strategy and ring IQ. This is elite physical education, built custom for you.',
    benefits: [
      'Master professional stance, guards, and slip mechanics',
      'Develop explosive power and micro-second counter-punching',
      'Advanced tactical sparring and ring presence',
      'Unleash supreme functional athletic flow'
    ],
    target: 'Amateurs, executive combat competitors, and dedicated fitness enthusiasts.',
    imageUrl: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=800&h=600'
  },
  {
    id: 'athletic-conditioning',
    title: 'Athletic Strength & Conditioning',
    subtitle: 'Build fighter-grade physical armor.',
    description: 'High-performance athletic preparation built to optimize cardiovascular efficiency, core rotational output, and high-impact metabolic recovery. Real training with no gimmicks—just pure, relentless work.',
    benefits: [
      'Build a fighter-grade, deep aerobic conditioning tank',
      'Maximize explosive core power and rotational speed',
      'Achieve advanced physical durability and structural balance',
      'Accelerate body recomposition and athletic lean mass'
    ],
    target: 'Athletes, high-performing corporate operators, and elite training junkies.',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800&h=600'
  }
];

export const philosophyPillars: PhilosophyPillar[] = [
  {
    id: 'discipline',
    title: 'Relentless Discipline',
    tagline: 'Doing what needs to be done, when it needs to be done.',
    description: 'Motivation gets you started, but discipline keeps you in the fight long after the excitement fades. Jacques coaches the core habits that turn high goals into daily non-negotiables.',
    keyPoints: [
      { title: 'The 10-Minute Rule', desc: 'Starting is 90% of the battle. We build habits that remove friction.' },
      { title: 'Zero Negotiation', desc: 'When the alarm goes off, the body moves. We train minds to stop debating with comfort.' },
      { title: 'Extreme Ownership', desc: 'No excuses. If your stamina fails, you train harder. If you fail, you analyze and adjust.' }
    ]
  },
  {
    id: 'character',
    title: 'Character Beyond the Ring',
    tagline: 'Respect is earned. Integrity is kept.',
    description: 'A champion is not defined by belt gold, but by how they treat others when no one is watching. Our focus is using boxing as a catalyst to build respect, patience, and unwavering moral code.',
    keyPoints: [
      { title: 'Respect for Authority & Peers', desc: 'Every session starts and ends with a handshake. Respect is our universal standard.' },
      { title: 'Emotional Regulation', desc: 'Anger inside the ring makes you sloppy. We teach youth to channel fire into calm precision.' },
      { title: 'Humility in Victory & Defeat', desc: 'Every sparring match is a lesson, never a playground for egos.' }
    ]
  },
  {
    id: 'resilience',
    title: 'Mental Toughness under Fire',
    tagline: 'Composure when the pressure rises.',
    description: 'Boxing mimics life: you will get hit, and you will get tired. The elite lesson is how to keep your hands up, breath controlled, and eyes locked on the target when under heavy stress.',
    keyPoints: [
      { title: 'Tactical Breath Control', desc: 'Using physical lung regulation to suppress adrenaline spikes and panic.' },
      { title: 'Sustained Focus', desc: 'Maintaining high ring-concentration despite extreme physical fatigue.' },
      { title: 'The Bounce-Back Reflex', desc: 'Instantly recovering composure after a hard blow or set-back.' }
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah M.',
    role: 'Parent of 15-year-old Mentee',
    text: 'Jacques has been a phenomenal influence on our son. Before training, he was completely unmotivated, spent hours on games, and had low self-esteem. Now, he stands tall, shows up early to class, takes pride in his chores, and has found true self-discipline.',
    tag: 'Parent',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't2',
    name: 'Richard D.',
    role: 'Founder & Venture Partner',
    text: 'I train with Jacques twice a week. His focus on pure, technical boxing is incredibly sharp, but the true benefit is mental. The laser focus and emotional control needed in his pad drills are directly transferable to high-stakes board negotiations.',
    tag: 'Executive',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't3',
    name: 'Marcus K.',
    role: 'Youth Trainee (Age 18)',
    text: 'Jacques didn’t just teach me how to box, he taught me how to grow up. He held me accountable every single week. When I wanted to slack off or skip conditioning, he reminded me of who I wanted to become. I am in the best shape of my life and just got accepted into college.',
    tag: 'Youth',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't4',
    name: 'Devon S.',
    role: 'Amateur Welterweight',
    text: 'I have trained under several coaches, but Jacques is on another level technically. His understanding of micro-movements, ring mechanics, and defense is flawless. He rebuilt my guard and sharpened my hooks. I am undefeated in my last four fights.',
    tag: 'Competitor',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150'
  }
];

// Helper to generate dynamic blueprints based on client challenges and dedication levels
export function generateActionBlueprint(challenge: ChallengeType, dedication: DedicationLevel): ActionPlan {
  const challengeInfo = {
    focus: {
      focusTitle: 'Emotional Regulating & Structured Focus Protocol',
      philosophyQuote: 'Discipline is the bridge between goals and accomplishments. Without structure, power is wasted.',
      mentalHabit: 'The "Non-Negotiable Hour": Dedicate 1 hour daily at the same time to your highest-value task. No screens, no tabs, no side debates.',
      physicalRoutine: 'Heavy Bag Rhythm Drills (Focus on deep continuous exhales on every punch. Focus on clean 1-2 combos for 3 minutes without interruption).',
      mentorshipAdvice: 'Stop waiting to "feel like it." Emotions are secondary to actions. Move your feet first, the mind will fall into rank.'
    },
    confidence: {
      focusTitle: 'Boundary-Setting & Stance Ownership Blueprint',
      philosophyQuote: 'Confidence is not built on comfort. It is forged by looking difficulty in the eyes and stepping forward anyway.',
      mentalHabit: 'The "Command Posture": Walk with shoulders back, chin tucked, and look people directly in the eye. Speak with steady, low volume.',
      physicalRoutine: 'Technical Footwork & Guard Drills (Hold a high, rock-solid guard in front of a mirror, moving 5 minutes forward, backward, left, right. Hold your ground).',
      mentorshipAdvice: 'Self-respect is earned by keeping the promises you make to yourself. Start with small, daily physical agreements.'
    },
    conditioning: {
      focusTitle: 'Fighter Metabolic Capacity & Durability Plan',
      philosophyQuote: 'Fatigue makes cowards of us all. The fighter who cannot breathe cannot think.',
      mentalHabit: 'The "Discomfort Threshold": When your body tells you to stop, complete exactly 10 more controlled repetitions. Expand your limits.',
      physicalRoutine: 'High-Intensity Tabata (20s punching sprints / 10s shadow boxing - repeat 8 times) + Rotational Plank Core strengthening.',
      mentorshipAdvice: 'Physical laziness is a slow leak in your character. Seal it with relentless, progressive sweat.'
    },
    stress: {
      focusTitle: 'High-Velocity Adrenaline Venting & Decompression Protocol',
      philosophyQuote: 'Calmness is power. In the eye of the storm, the experienced fighter slows down, breathes, and acts.',
      mentalHabit: 'The "Digital Lockdown": 45 minutes of screen-free decompression immediately after high-stress tasks. Shift attention back to physical breath.',
      physicalRoutine: 'Power Shadow Boxing (Deliver heavy, full-extension hooks and cross punches focusing on dynamic hip rotation and muscle release).',
      mentorshipAdvice: 'Stress is unchanneled power. Use the heavy bag to vent the tension, then step back into your life with a cold, clear head.'
    }
  };

  const dedicationSchedules = {
    light: [
      'Day 1: 30-min Physical Routine (Drills + Core Conditioning)',
      'Day 3: 30-min Technical Shadowboxing & Guard Integrity Practice',
      'Daily: 5-min Morning Breathing & Mental Alignment Habit'
    ],
    moderate: [
      'Day 1: 45-min High-Metabolic Conditioning Circuit',
      'Day 3: 45-min Technical Stance & Heavy-Bag Punch Mechanics',
      'Day 5: 30-min Endurance Run + Shadowboxing Pace Drill',
      'Daily: 10-min Posture & Digital Lockdown Habit'
    ],
    intensive: [
      'Day 1: 60-min Elite Combat Strength & Power Rotation',
      'Day 2: 45-min High-Velocity Punching Sprints & Reflex Practice',
      'Day 4: 60-min Intense Combat Conditioning & Ring Footwork Run',
      'Day 5: 45-min Sparring/Technical Combat Simulation Drill',
      'Daily: 15-min Deep Accountability Reflection & Habit Locking'
    ]
  };

  return {
    challenge,
    dedication,
    focusTitle: challengeInfo[challenge].focusTitle,
    philosophyQuote: challengeInfo[challenge].philosophyQuote,
    mentalHabit: challengeInfo[challenge].mentalHabit,
    physicalRoutine: challengeInfo[challenge].physicalRoutine,
    mentorshipAdvice: challengeInfo[challenge].mentorshipAdvice,
    weeklyPlan: dedicationSchedules[dedication]
  };
}
