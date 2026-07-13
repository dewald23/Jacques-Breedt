/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Program {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  target: string;
  imageUrl: string;
}

export interface PhilosophyPillar {
  id: string;
  title: string;
  tagline: string;
  description: string;
  keyPoints: { title: string; desc: string }[];
}

export interface BookingSession {
  id: string;
  name: string;
  email: string;
  phone: string;
  programType: string;
  date: string;
  timeSlot: string;
  ageDetails?: string; // especially for youth mentorship (e.g., age of youth)
  notes?: string;
  status: 'pending' | 'confirmed';
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  tag: 'Parent' | 'Youth' | 'Executive' | 'Competitor';
  avatarUrl?: string;
}

export type ChallengeType = 'focus' | 'confidence' | 'conditioning' | 'stress';
export type DedicationLevel = 'light' | 'moderate' | 'intensive';

export interface ActionPlan {
  challenge: ChallengeType;
  dedication: DedicationLevel;
  focusTitle: string;
  philosophyQuote: string;
  mentalHabit: string;
  physicalRoutine: string;
  mentorshipAdvice: string;
  weeklyPlan: string[];
}
