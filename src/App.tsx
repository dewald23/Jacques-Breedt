/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Philosophy from './components/Philosophy';
import ActionPlanner from './components/ActionPlanner';
import Scheduler from './components/Scheduler';
import SessionsDashboard from './components/SessionsDashboard';
import { programs, testimonials } from './data';
import { BookingSession } from './types';
import { 
  Shield, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight, 
  Star, 
  Activity, 
  CheckCircle, 
  Award, 
  BookOpen, 
  Clock, 
  ChevronRight, 
  Sparkles,
  Zap,
  Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [bookings, setBookings] = useState<BookingSession[]>([]);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  
  // States for diagnostic communication (ActionPlanner -> Scheduler)
  const [preloadedProgramId, setPreloadedProgramId] = useState('');
  const [preloadedNotes, setPreloadedNotes] = useState('');

  // Load bookings on mount
  useEffect(() => {
    const saved = localStorage.getItem('jb_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (err) {
        console.error('Error parsing saved bookings', err);
      }
    }
  }, []);

  const handleBookingSuccess = (newBooking: BookingSession) => {
    setBookings((prev) => {
      const updated = [...prev, newBooking];
      localStorage.setItem('jb_bookings', JSON.stringify(updated));
      return updated;
    });
    // Open dashboard to show them their session request is pending
    setTimeout(() => {
      setIsDashboardOpen(true);
    }, 1000);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) => {
      const updated = prev.filter((b) => b.id !== bookingId);
      localStorage.setItem('jb_bookings', JSON.stringify(updated));
      return updated;
    });
  };

  const handleBlueprintGenerated = (programId: string, notes: string) => {
    setPreloadedProgramId(programId);
    setPreloadedNotes(notes);
  };

  const handleClearPreloaded = () => {
    setPreloadedProgramId('');
    setPreloadedNotes('');
  };

  const selectProgramAndScroll = (pId: string) => {
    setPreloadedProgramId(pId);
    const notesStr = `Interested format: ${programs.find(p => p.id === pId)?.title || pId}`;
    setPreloadedNotes(notesStr);
    
    // Scroll to scheduler
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-dark text-gray-100 font-sans overflow-x-hidden">
      
      {/* Header */}
      <Header 
        onOpenDashboard={() => setIsDashboardOpen(true)} 
        bookingCount={bookings.length} 
      />

      {/* Floating Dashboard Overlay Drawer */}
      <AnimatePresence>
        {isDashboardOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDashboardOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />
            {/* Slide drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative h-full max-w-lg w-full flex items-center justify-center p-4 sm:p-6"
            >
              <SessionsDashboard
                bookings={bookings}
                onCancelBooking={handleCancelBooking}
                onClose={() => setIsDashboardOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Hero Section (AIDA - Attention Builder) */}
      <section id="hero" className="relative min-h-[95vh] flex items-center pt-24 pb-16 overflow-hidden">
        {/* Cinematic dark sports background overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=1920&h=1080"
            alt="Elite Boxing Ring Atmosphere"
            className="w-full h-full object-cover filter brightness-[0.22] contrast-[1.1]"
            referrerPolicy="no-referrer"
          />
          {/* Radial mask for premium dark gold glow */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/80 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headline copy */}
            <div className="lg:col-span-7 space-y-8 text-left">
              
              {/* Top Announcement Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold/10 border border-brand-gold/20 rounded-full">
                <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
                <span className="text-[10px] font-mono tracking-widest text-brand-gold font-bold uppercase">
                  Elite Mentorship & Athletic Character Strategy
                </span>
              </div>

              {/* AIDA Heading (Attention Phase) */}
              <h1 className="text-5xl sm:text-6xl xl:text-7xl font-display font-black tracking-tight text-white uppercase leading-[0.95]">
                BUILD THE <span className="text-brand-gold">DISCIPLINE.</span> <br />
                SHAPE THE <span className="text-brand-gold">CHARACTER.</span> <br />
                COMMAND THE RING.
              </h1>

              {/* Lead paragraph targeting Jacques's focus on mentorship & discipline */}
              <p className="text-gray-300 font-sans text-lg sm:text-xl leading-relaxed max-w-2xl">
                True physical development begins in the mind. Jacques Breedt integrates master-class boxing instruction, elite conditioning, and intensive youth character development to build unbreakable people who lead inside and outside the ring.
              </p>

              {/* Bullet proof-points / Authority indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-800 max-w-xl">
                <div>
                  <span className="block font-display font-black text-2xl sm:text-3xl text-brand-gold">
                    20+ YRS
                  </span>
                  <span className="block text-[10px] uppercase font-mono tracking-widest text-gray-400 mt-1">
                    Combat Coaching
                  </span>
                </div>
                <div>
                  <span className="block font-display font-black text-2xl sm:text-3xl text-brand-gold">
                    100+
                  </span>
                  <span className="block text-[10px] uppercase font-mono tracking-widest text-gray-400 mt-1">
                    Youth Mentored
                  </span>
                </div>
                <div>
                  <span className="block font-display font-black text-2xl sm:text-3xl text-brand-gold">
                    100%
                  </span>
                  <span className="block text-[10px] uppercase font-mono tracking-widest text-gray-400 mt-1">
                    Personal Focus
                  </span>
                </div>
              </div>

              {/* Dynamic CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a
                  href="#planner"
                  className="bg-brand-gold hover:bg-brand-gold-hover text-black px-8 py-4 rounded-xl font-display font-black text-sm uppercase tracking-widest shadow-[0_4px_25px_rgba(212,175,55,0.2)] transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Begin Free Diagnostics</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#book"
                  className="bg-brand-gray/50 hover:bg-[#252525] text-white border border-gray-800 hover:border-gray-700 px-8 py-4 rounded-xl font-display font-black text-sm uppercase tracking-widest transition-all text-center"
                >
                  Book Consultation
                </a>
              </div>

            </div>

            {/* Right Column: Key Portrait Box / Card Layout */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-brand-gold to-yellow-600 rounded-3xl blur-md opacity-25" />
              <div className="relative bg-brand-gray/80 border border-gray-800 rounded-3xl overflow-hidden p-6 sm:p-8 flex flex-col justify-between">
                
                {/* Custom badge */}
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-brand-gold/10 rounded-xl border border-brand-gold/20 text-brand-gold">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <span className="block text-xs uppercase font-mono text-gray-400">Head Coach</span>
                    <span className="block font-display font-extrabold text-base text-white">Jacques Breedt</span>
                  </div>
                </div>

                <div className="space-y-4 text-left">
                  <span className="text-brand-gold font-mono text-xs uppercase tracking-wider font-bold">
                    Jacques's Core Promise:
                  </span>
                  <p className="text-white font-sans text-sm italic leading-relaxed">
                    "I don't train people to show off. I train parents’ kids, young adults, and business leaders to survive stress, master physical strength, respect themselves, and out-discipline their competition."
                  </p>
                  
                  <div className="pt-4 border-t border-gray-800/60 space-y-2 text-xs font-mono text-gray-300">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                      <span>Zero negotiation with physical comfort</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                      <span>Elite attention to alignment & stance</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                      <span>Unbreakable accountability blueprints</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Philosophy Section (AIDA - Interest Builder) */}
      <Philosophy />

      {/* Programs Showcase Section (AIDA - Desire Builder) */}
      <section id="programs" className="py-24 bg-brand-gray/20 border-y border-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-brand-gold font-mono text-xs uppercase tracking-[0.25em] font-semibold">
              Training Formats
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
              COACHING DECK & PROGRAM FORMATS
            </h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto mt-6 mb-4" />
            <p className="text-gray-400 font-sans text-lg">
              Jacques’s curriculum is strictly outcome-driven. Choose the vertical that matches your current developmental objectives.
            </p>
          </div>

          {/* Programs Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {programs.map((p) => (
              <div
                key={p.id}
                className="bg-brand-dark/90 border border-gray-800 hover:border-brand-gold/30 rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_10px_30px_rgba(0,0,0,0.4)] flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1"
                id={`program-card-${p.id}`}
              >
                {/* Program Header Image & Gradient */}
                <div className="h-56 relative overflow-hidden shrink-0">
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-black/50" />
                  
                  {/* Category Pill */}
                  <span className="absolute bottom-4 left-4 inline-block px-3 py-1 bg-brand-gold text-black text-[10px] font-mono font-bold tracking-widest uppercase rounded">
                    {p.id === 'youth-mentorship' ? 'Mentorship' : p.id === 'elite-boxing' ? 'Technical' : 'Conditioning'}
                  </span>
                </div>

                {/* Program Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between text-left space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-display font-black text-2xl uppercase text-white tracking-tight leading-none group-hover:text-brand-gold transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-brand-gold font-mono text-xs font-semibold">
                      {p.subtitle}
                    </p>
                    <p className="text-gray-400 font-sans text-sm leading-relaxed pt-1">
                      {p.description}
                    </p>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-2.5 pt-3 border-t border-gray-800/60">
                    <span className="block text-[10px] font-mono uppercase text-gray-500 tracking-wider">
                      Expected Deliverables:
                    </span>
                    {p.benefits.map((benefit, i) => (
                      <div key={i} className="flex gap-2.5 items-start text-xs sm:text-sm font-sans text-gray-300">
                        <CheckCircle className="w-4.5 h-4.5 text-brand-gold shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Target demographic */}
                  <div className="p-3 bg-brand-dark/50 rounded-lg border border-gray-800/80 mt-2">
                    <span className="block text-[9px] uppercase tracking-widest font-mono text-gray-500">
                      Trainee Profile:
                    </span>
                    <span className="block text-xs font-sans text-gray-300 font-medium mt-0.5">
                      {p.target}
                    </span>
                  </div>
                </div>

                {/* CTA Action */}
                <div className="p-6 sm:px-8 sm:pb-8 pt-0 bg-[#141414]/30">
                  <button
                    onClick={() => selectProgramAndScroll(p.id)}
                    className="w-full bg-transparent hover:bg-brand-gold text-brand-gold hover:text-black border border-brand-gold/30 hover:border-brand-gold py-3 rounded-xl font-display font-extrabold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_4px_15px_rgba(212,175,55,0.1)]"
                    id={`select-format-btn-${p.id}`}
                  >
                    <span>SELECT FORMAT & BOOK</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Interactive Action Planner Diagnostic (AIDA - Desire Converter) */}
      <ActionPlanner onBlueprintGenerated={handleBlueprintGenerated} />

      {/* Testimonials & Success Stories (AIDA - Social Proof / Credibility Builder) */}
      <section id="testimonials" className="py-24 bg-brand-dark relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-brand-gold font-mono text-xs uppercase tracking-[0.25em] font-semibold">
              Case Files & Outcomes
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
              OUTCOMES REGISTER: SUCCESS STORIES
            </h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto mt-6 mb-4" />
            <p className="text-gray-400 font-sans text-lg">
              Read authentic feedback from parents, youth mentees, corporate directors, and fighters trained directly under Jacques Breedt's supervision.
            </p>
          </div>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-brand-gray/40 border border-gray-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between text-left space-y-6 hover:border-gray-700 transition-all shadow-md relative"
                id={`testimonial-card-${t.id}`}
              >
                {/* Stars and tag */}
                <div className="flex justify-between items-center">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 bg-brand-gold/10 border border-brand-gold/25 rounded text-[10px] font-mono font-bold text-brand-gold uppercase">
                    {t.tag}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-gray-300 font-sans text-sm sm:text-base leading-relaxed italic">
                  "{t.text}"
                </p>

                {/* Profiler Info */}
                <div className="flex items-center gap-3.5 pt-4 border-t border-gray-800/50">
                  <img
                    src={t.avatarUrl}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-brand-gold/20"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="block font-display font-bold text-sm text-white">
                      {t.name}
                    </span>
                    <span className="block font-mono text-[10px] text-gray-500 mt-0.5">
                      {t.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Closing callout statement */}
          <div className="mt-16 text-center max-w-2xl mx-auto p-6 bg-brand-gray/30 border border-gray-800 rounded-xl font-mono text-xs text-gray-400">
            <span>Every single transformation is built on individual effort. We do not promise easy success. We promise a disciplined route.</span>
          </div>

        </div>
      </section>

      {/* Booking Scheduler Desk (AIDA - Action Phase) */}
      <Scheduler
        preloadedProgramId={preloadedProgramId}
        preloadedNotes={preloadedNotes}
        onClearPreloaded={handleClearPreloaded}
        onBookingSuccess={handleBookingSuccess}
      />

      {/* Contact Details & Map Area */}
      <section className="py-16 bg-brand-gray/20 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            
            {/* Contact cards */}
            <div className="space-y-6 text-left">
              <div>
                <span className="block text-[10px] uppercase font-mono tracking-widest text-brand-gold mb-1">
                  Location Headquarters
                </span>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-gold mt-0.5 shrink-0" />
                  <p className="text-gray-300 text-sm font-sans leading-relaxed">
                    Breedt Combat Gym & Academy,<br />
                    Constantia, Cape Town, South Africa
                  </p>
                </div>
              </div>

              <div>
                <span className="block text-[10px] uppercase font-mono tracking-widest text-brand-gold mb-1">
                  Direct Line
                </span>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                  <a href="tel:+27821234567" className="text-gray-300 text-sm hover:text-white transition-colors">
                    +27 (0) 82 123 4567
                  </a>
                </div>
              </div>

              <div>
                <span className="block text-[10px] uppercase font-mono tracking-widest text-brand-gold mb-1">
                  Command Desk Email
                </span>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                  <a href="mailto:jacques@breedtcombat.com" className="text-gray-300 text-sm hover:text-white transition-colors">
                    jacques@breedtcombat.com
                  </a>
                </div>
              </div>
            </div>

            {/* Middle Quote Statement */}
            <div className="lg:col-span-2 text-left lg:border-l border-gray-800 lg:pl-10 space-y-4">
              <span className="inline-block px-3 py-1 bg-brand-gold/10 text-brand-gold text-[10px] font-mono font-bold tracking-widest uppercase rounded">
                A Note For Parents & Youth
              </span>
              <p className="text-gray-300 font-sans text-sm leading-relaxed">
                "As a parent, I understand the challenges of raising youth in an era of digital noise, lack of focus, and blurred boundaries. My program is structured to provide high-impact, physical boundaries that help teenagers discover their own strengths, take accountability, and learn respectful leadership."
              </p>
              <div className="flex items-center gap-2 pt-2 text-[10px] text-gray-500 font-mono">
                <Shield className="w-4 h-4 text-brand-gold" />
                <span>Underage trainees require explicit parental/guardian sign-off prior to sparring.</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Pure, Simple Footer */}
      <footer className="py-8 bg-brand-dark border-t border-gray-900 text-center font-mono text-[10px] text-gray-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <span>© 2026 Jacques Breedt Elite Combat Systems. All Rights Reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#philosophy" className="hover:text-white transition-colors">Philosophy</a>
            <a href="#programs" className="hover:text-white transition-colors">Programs</a>
            <a href="#planner" className="hover:text-white transition-colors">Planner</a>
            <a href="#book" className="hover:text-brand-gold transition-colors font-bold text-gray-400">Book Strategy Session</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

