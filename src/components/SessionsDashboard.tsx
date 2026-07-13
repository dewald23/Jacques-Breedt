/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookingSession } from '../types';
import { programs } from '../data';
import { Calendar, Clock, Trash2, ShieldAlert, CheckCircle, Info, HeartHandshake, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SessionsDashboardProps {
  bookings: BookingSession[];
  onCancelBooking: (id: string) => void;
  onClose: () => void;
}

export default function SessionsDashboard({ bookings, onCancelBooking, onClose }: SessionsDashboardProps) {
  
  const getProgramTitle = (pId: string) => {
    const prog = programs.find((p) => p.id === pId);
    return prog ? prog.title : 'Personalized Session';
  };

  const getFriendlyDate = (dateStr: string) => {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const commandOftheWeek = "Discipline is doing what needs to be done, when it needs to be done, regardless of your emotional state. Composure is staying quiet inside while your hands are busy.";

  return (
    <div className="bg-[#141414] border border-gray-800 rounded-2xl p-6 sm:p-8 max-w-lg w-full shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
      
      {/* Header */}
      <div className="flex justify-between items-start border-b border-gray-800 pb-4 mb-6">
        <div>
          <h3 className="font-display font-extrabold text-white text-xl uppercase tracking-wider">
            YOUR DISCIPLINE DOSSIER
          </h3>
          <span className="block text-[10px] font-mono text-brand-gold uppercase tracking-widest mt-0.5">
            Active Strategy Requests
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-brand-gray transition-colors"
          title="Minimize Dashboard"
          id="dashboard-close-btn"
        >
          <EyeOff className="w-5 h-5" />
        </button>
      </div>

      {/* Commandment Box */}
      <div className="p-4 bg-brand-gold/5 border border-brand-gold/15 rounded-xl mb-6 text-left">
        <div className="flex gap-2 items-center text-brand-gold font-mono text-[9px] uppercase tracking-widest font-black mb-1.5">
          <HeartHandshake className="w-3.5 h-3.5" />
          Jacques's Call to Action
        </div>
        <p className="text-gray-300 font-sans text-xs italic leading-relaxed">
          "{commandOftheWeek}"
        </p>
      </div>

      {/* Bookings List */}
      <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
        <AnimatePresence mode="popLayout">
          {bookings.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-10 text-gray-500 border border-dashed border-gray-800 rounded-xl"
              key="empty-dashboard"
            >
              <Info className="w-8 h-8 text-gray-600 mx-auto mb-2" />
              <p className="font-display font-bold text-sm text-gray-400 uppercase tracking-wide">
                No Active Sessions Scheduled
              </p>
              <p className="text-xs text-gray-500 max-w-xs mx-auto mt-1 leading-normal font-sans">
                You have not logged any requests. Scroll down to the booking desk, diagnose your challenge, and lock in a date.
              </p>
            </motion.div>
          ) : (
            bookings.map((booking) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="p-4 bg-brand-dark border border-gray-800 rounded-xl hover:border-gray-700 transition-all text-left space-y-3 relative group"
                id={`session-card-${booking.id}`}
              >
                
                {/* Header status */}
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="block text-xs font-display font-extrabold text-white uppercase tracking-wide">
                      {getProgramTitle(booking.programType)}
                    </span>
                    <span className="block text-[9px] font-mono text-gray-400 mt-0.5 uppercase">
                      Client: {booking.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 px-2 py-0.5 bg-brand-gold/10 border border-brand-gold/20 rounded text-[9px] font-mono font-bold text-brand-gold uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-ping" />
                    <span>{booking.status}</span>
                  </div>
                </div>

                {/* Date & Time Grid */}
                <div className="grid grid-cols-2 gap-3 pt-1 border-t border-gray-900/40 text-[11px] font-mono text-gray-300">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                    <span>{getFriendlyDate(booking.date)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-brand-gold" />
                    <span>{booking.timeSlot}</span>
                  </div>
                </div>

                {/* Conditional Trainee Details */}
                {booking.ageDetails && (
                  <div className="p-2 bg-brand-gold/5 rounded border border-brand-gold/10 text-[10px] font-mono text-brand-gold flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                    <span>Youth Trainee Age: {booking.ageDetails} (Guardian Support Active)</span>
                  </div>
                )}

                {/* Notes summary */}
                {booking.notes && (
                  <div className="p-2 bg-[#181818] rounded text-[10px] text-gray-400 font-sans leading-relaxed">
                    <span className="font-bold text-gray-300 block mb-0.5">Focus Objective:</span>
                    <p className="line-clamp-2">{booking.notes}</p>
                  </div>
                )}

                {/* Cancel Trigger */}
                <div className="flex justify-end pt-1">
                  <button
                    onClick={() => onCancelBooking(booking.id)}
                    className="flex items-center gap-1.5 text-red-400 hover:text-red-300 text-[10px] font-mono uppercase tracking-wide transition-colors py-1 px-2 rounded hover:bg-red-950/20"
                    title="Cancel Booking Request"
                    id={`cancel-btn-${booking.id}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Cancel Request</span>
                  </button>
                </div>

              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Bottom info */}
      <div className="mt-6 pt-4 border-t border-gray-800 text-center flex items-center justify-center gap-2 text-xs font-sans text-gray-400">
        <CheckCircle className="w-4 h-4 text-emerald-500" />
        <span>Your data is persisted in browser storage.</span>
      </div>

    </div>
  );
}
