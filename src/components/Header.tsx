/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, Shield, CalendarCheck } from 'lucide-react';

interface HeaderProps {
  onOpenDashboard: () => void;
  bookingCount: number;
}

export default function Header({ onOpenDashboard, bookingCount }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Programs', href: '#programs' },
    { name: 'Discipline Planner', href: '#planner' },
    { name: 'Success Stories', href: '#testimonials' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#121212]/95 backdrop-blur-md border-b border-[#d4af37]/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo / Brand */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-brand-gold text-black rounded flex items-center justify-center font-display font-black tracking-widest text-lg shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-transform group-hover:scale-105">
              JB
            </div>
            <div>
              <span className="block font-display font-black text-xl tracking-tight text-white group-hover:text-brand-gold transition-colors">
                JACQUES BREEDT
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 font-mono">
                Coaching & Mentorship
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-sm font-medium text-gray-300 hover:text-brand-gold tracking-wide transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onOpenDashboard}
              className="relative p-2 text-gray-400 hover:text-white transition-colors"
              title="View Scheduled Sessions"
              id="dashboard-trigger-btn"
            >
              <CalendarCheck className="w-6 h-6" />
              {bookingCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-gold text-black font-display font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-brand-dark animate-pulse">
                  {bookingCount}
                </span>
              )}
            </button>
            <a
              href="#book"
              className="bg-brand-gold hover:bg-brand-gold-hover text-black px-6 py-2.5 rounded font-display font-extrabold text-sm uppercase tracking-wider shadow-[0_4px_14px_rgba(212,175,55,0.2)] transition-all duration-300 hover:-translate-y-0.5"
            >
              Book Session
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={onOpenDashboard}
              className="relative p-2 text-gray-400 hover:text-white"
            >
              <CalendarCheck className="w-6 h-6" />
              {bookingCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-gold text-black font-display font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-brand-dark">
                  {bookingCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-[#1e1e1e] focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#181818] border-b border-[#d4af37]/10 px-4 pt-2 pb-6 space-y-4">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded text-base font-medium text-gray-300 hover:text-brand-gold hover:bg-[#222] transition-all"
              >
                {link.name}
              </a>
            ))}
            <hr className="border-gray-800 my-2" />
            <a
              href="#book"
              onClick={() => setIsOpen(false)}
              className="block text-center bg-brand-gold hover:bg-brand-gold-hover text-black py-3 rounded font-display font-extrabold text-sm uppercase tracking-wider"
            >
              Book Strategy Session
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
