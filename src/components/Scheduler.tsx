/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BookingSession } from '../types';
import { programs } from '../data';
import { Calendar, Clock, Phone, Mail, User, ShieldAlert, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SchedulerProps {
  preloadedProgramId: string;
  preloadedNotes: string;
  onClearPreloaded: () => void;
  onBookingSuccess: (newBooking: BookingSession) => void;
}

export default function Scheduler({
  preloadedProgramId,
  preloadedNotes,
  onClearPreloaded,
  onBookingSuccess,
}: SchedulerProps) {
  // Booking Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [programId, setProgramId] = useState(programs[0].id);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [youthAge, setYouthAge] = useState('');
  const [notes, setNotes] = useState('');
  const [parentConsent, setParentConsent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Sync preloaded variables when they are set by the ActionPlanner
  useEffect(() => {
    if (preloadedProgramId) {
      setProgramId(preloadedProgramId);
    }
    if (preloadedNotes) {
      setNotes(preloadedNotes);
    }
  }, [preloadedProgramId, preloadedNotes]);

  // Generate list of next 7 available dates (excluding Sundays if desired, but let's just make next 7 days for ease)
  const getNextDays = () => {
    const dates = [];
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // Start from tomorrow
    for (let i = 1; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      
      // Skip Sundays for coaching
      if (d.getDay() === 0) continue;

      const dateStr = d.toISOString().split('T')[0];
      const label = `${weekdays[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
      dates.push({ value: dateStr, label });
    }
    return dates;
  };

  const availableDates = getNextDays();

  // Coaching Slots
  const timeSlots = [
    { value: '07:00', label: '07:00 AM (Early Combat)' },
    { value: '09:00', label: '09:00 AM (Technical Focus)' },
    { value: '11:00', label: '11:00 AM (Peak Conditioning)' },
    { value: '15:00', label: '03:00 PM (Youth Session)' },
    { value: '17:00', label: '05:00 PM (After-School Mentorship)' },
    { value: '18:30', label: '06:30 PM (Elite Ring Work)' },
    { value: '20:00', label: '08:00 PM (Night Decompression)' },
  ];

  // If youth-mentorship is active, we should check age requirements
  const isYouthSelected = programId === 'youth-mentorship';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Validations
    if (!name.trim()) return setErrorMsg('Name is required.');
    if (!email.trim() || !email.includes('@')) return setErrorMsg('A valid email is required.');
    if (!phone.trim()) return setErrorMsg('Phone number is required.');
    if (!selectedDate) return setErrorMsg('Please select a training date.');
    if (!selectedTimeSlot) return setErrorMsg('Please select a convenient time slot.');

    if (isYouthSelected) {
      if (!youthAge) return setErrorMsg("Please input the youth mentee's age.");
      const ageNum = parseInt(youthAge, 10);
      if (isNaN(ageNum) || ageNum < 10 || ageNum > 23) {
        return setErrorMsg('Youth Mentorship is focused on ages 10 to 23.');
      }
      if (!parentConsent) {
        return setErrorMsg('Parent or legal guardian consent is required for underage trainees.');
      }
    }

    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      const newBooking: BookingSession = {
        id: 'bk_' + Math.random().toString(36).substr(2, 9),
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        programType: programId,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        ageDetails: isYouthSelected ? youthAge : undefined,
        notes: notes.trim(),
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      // Save to localStorage
      const existing = localStorage.getItem('jb_bookings');
      const bookingsList = existing ? JSON.parse(existing) : [];
      bookingsList.push(newBooking);
      localStorage.setItem('jb_bookings', JSON.stringify(bookingsList));

      onBookingSuccess(newBooking);
      setIsSubmitting(false);
      setSuccess(true);
      onClearPreloaded();

      // Reset form fields
      setName('');
      setEmail('');
      setPhone('');
      setSelectedDate('');
      setSelectedTimeSlot('');
      setYouthAge('');
      setNotes('');
      setParentConsent(false);
    }, 1200);
  };

  return (
    <section id="book" className="py-24 bg-brand-dark relative">
      {/* Visual Accents */}
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header (AIDA - Action Phase) */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-gold font-mono text-xs uppercase tracking-[0.25em] font-semibold">
            SECURE YOUR SEAT
          </span>
          <h2 className="mt-3 text-4xl font-display font-black tracking-tight text-white uppercase sm:text-5xl">
            BOOK A 1-ON-1 STRATEGY SESSION
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto mt-6 mb-4" />
          <p className="text-gray-400 font-sans text-lg leading-relaxed">
            Take action today. Enter your physical objectives or youth mentorship details below to schedule your diagnostic combat strategy session directly with Coach Jacques Breedt.
          </p>
        </div>

        <div className="bg-brand-gray/40 border border-gray-800 rounded-3xl p-6 sm:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-md">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12 px-4 flex flex-col items-center justify-center"
                key="success-message"
              >
                <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <span className="text-brand-gold font-mono text-xs uppercase tracking-widest font-bold mb-1">
                  STRATEGY REQUEST RECEIVED
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-wider mb-4">
                  THE DISCIPLINE PROCESS HAS BEGUN
                </h3>
                <p className="text-gray-400 max-w-md mx-auto font-sans text-sm sm:text-base leading-relaxed mb-8">
                  Your strategy request has been logged successfully. Jacques will review your profile and contact you within 24 hours to confirm your selected time. Prepare to work.
                </p>
                <div className="p-4 bg-brand-dark border border-gray-800 rounded-xl text-left w-full max-w-sm font-mono text-xs text-gray-400 space-y-1.5">
                  <div className="flex justify-between"><span>Status:</span> <span className="text-brand-gold font-bold uppercase">Pending Confirmation</span></div>
                  <div className="flex justify-between"><span>Next Step:</span> <span className="text-white font-bold">Watch your Email/SMS</span></div>
                </div>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-8 bg-brand-gold hover:bg-brand-gold-hover text-black px-6 py-2.5 rounded font-display font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Schedule Another Session
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8" key="booking-form">
                
                {/* Form Alert Bar */}
                {errorMsg && (
                  <div className="p-4 bg-red-950/40 border border-red-800/40 rounded-xl flex items-center gap-3 text-red-200 text-sm font-sans">
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {preloadedNotes && (
                  <div className="p-4 bg-brand-gold/10 border border-brand-gold/20 rounded-xl flex items-center justify-between gap-3 text-brand-gold text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 animate-pulse" />
                      <span>Custom Discipline Plan Preloaded from diagnostics.</span>
                    </div>
                    <button
                      type="button"
                      onClick={onClearPreloaded}
                      className="underline text-gray-400 hover:text-white"
                    >
                      Clear
                    </button>
                  </div>
                )}

                {/* Grid Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider text-gray-400 font-mono font-bold">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-[#141414] border border-gray-800 focus:border-brand-gold/40 text-white rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none transition-colors"
                        id="booking-name"
                      />
                    </div>
                  </div>

                  {/* Contact Email */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider text-gray-400 font-mono font-bold">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full bg-[#141414] border border-gray-800 focus:border-brand-gold/40 text-white rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none transition-colors"
                        id="booking-email"
                      />
                    </div>
                  </div>

                  {/* Contact Phone */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider text-gray-400 font-mono font-bold">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+27 82 123 4567"
                        className="w-full bg-[#141414] border border-gray-800 focus:border-brand-gold/40 text-white rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none transition-colors"
                        id="booking-phone"
                      />
                    </div>
                  </div>

                  {/* Selected Program */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-wider text-gray-400 font-mono font-bold">
                      Select Program Format
                    </label>
                    <select
                      value={programId}
                      onChange={(e) => setProgramId(e.target.value)}
                      className="w-full bg-[#141414] border border-gray-800 focus:border-brand-gold/40 text-white rounded-xl py-3.5 px-4 text-sm focus:outline-none transition-colors appearance-none"
                      id="booking-program-select"
                    >
                      {programs.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                </div>

                {/* Youth Mentorship Conditional Details */}
                <AnimatePresence>
                  {isYouthSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-5 bg-brand-gold/5 border border-brand-gold/10 rounded-2xl space-y-4 overflow-hidden"
                      key="youth-details"
                    >
                      <div className="flex items-start gap-3">
                        <ShieldAlert className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-display font-bold text-white text-sm uppercase">
                            Youth Mentorship Accountability Parameters
                          </h4>
                          <p className="text-gray-400 text-xs font-sans mt-0.5">
                            Jacques Breedt works intensely with teens to build discipline. Please specify the youth's age and confirm parent or guardian support.
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div className="space-y-1.5">
                          <label className="block text-[10px] uppercase text-gray-400 font-mono font-semibold">
                            Trainee's Age (Ages 10-23)
                          </label>
                          <input
                            type="number"
                            value={youthAge}
                            onChange={(e) => setYouthAge(e.target.value)}
                            placeholder="e.g. 15"
                            className="w-full bg-[#141414] border border-gray-800 focus:border-brand-gold/40 text-white rounded-lg py-2.5 px-4 text-sm focus:outline-none"
                            id="booking-youth-age"
                          />
                        </div>
                        
                        <div className="flex items-end pb-1.5">
                          <label className="flex items-center gap-2.5 text-xs text-gray-300 font-sans cursor-pointer">
                            <input
                              type="checkbox"
                              checked={parentConsent}
                              onChange={(e) => setParentConsent(e.target.checked)}
                              className="w-4 h-4 rounded border-gray-800 text-brand-gold focus:ring-brand-gold focus:ring-offset-brand-dark bg-[#141414]"
                              id="parent-consent-checkbox"
                            />
                            <span>I confirm parent/guardian support.</span>
                          </label>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Training Date Picker (Compact Row Buttons) */}
                <div className="space-y-3">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-mono font-bold flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-brand-gold" />
                    Select Target Session Date (Mon-Sat)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                    {availableDates.map((date) => {
                      const isSelected = selectedDate === date.value;
                      return (
                        <button
                          key={date.value}
                          type="button"
                          onClick={() => setSelectedDate(date.value)}
                          className={`py-3.5 px-2 rounded-xl text-center text-xs font-mono border transition-all ${
                            isSelected
                              ? 'bg-brand-gold text-black border-brand-gold font-bold shadow-[0_0_12px_rgba(212,175,55,0.15)]'
                              : 'bg-[#141414] border-gray-800 text-gray-400 hover:border-gray-700 hover:text-white'
                          }`}
                          id={`booking-date-${date.value}`}
                        >
                          {date.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Training Time Slots */}
                <div className="space-y-3">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-mono font-bold flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-brand-gold" />
                    Select Preferred Training Time Block
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-2">
                    {timeSlots.map((slot) => {
                      const isSelected = selectedTimeSlot === slot.value;
                      return (
                        <button
                          key={slot.value}
                          type="button"
                          onClick={() => setSelectedTimeSlot(slot.value)}
                          className={`py-3 px-3 rounded-xl text-left text-xs font-mono border transition-all flex items-center gap-2 ${
                            isSelected
                              ? 'bg-brand-gold text-black border-brand-gold font-bold shadow-[0_0_12px_rgba(212,175,55,0.15)]'
                              : 'bg-[#141414] border-gray-800 text-gray-400 hover:border-gray-700 hover:text-white'
                          }`}
                          id={`booking-slot-${slot.value}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-black' : 'bg-brand-gold'}`} />
                          <span>{slot.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Notes / Special Requests */}
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-mono font-bold">
                    Primary Athletic Goals or Specific Life Bottlenecks
                  </label>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Describe what you or your youth mentee are trying to solve or build..."
                    className="w-full bg-[#141414] border border-gray-800 focus:border-brand-gold/40 text-white rounded-xl p-4 text-sm focus:outline-none transition-colors"
                    id="booking-notes"
                  />
                </div>

                {/* Submission CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-gold hover:bg-brand-gold-hover disabled:bg-brand-gold/50 disabled:cursor-not-allowed text-black font-display font-black text-sm uppercase tracking-widest py-4.5 rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(212,175,55,0.25)] transition-all transform hover:-translate-y-0.5"
                  id="booking-submit-btn"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>LOGGING SESSION PATH...</span>
                    </>
                  ) : (
                    <>
                      <span>SUBMIT MY STRATEGY REQUEST</span>
                    </>
                  )}
                </button>

              </form>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
