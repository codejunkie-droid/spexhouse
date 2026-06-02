'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';

export default function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#book') {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    // Check initial hash
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const close = () => {
    window.history.pushState(null, '', window.location.pathname);
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#050505]/80 backdrop-blur-md"
            onClick={close}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg bg-[#0A0A0A] border border-[#1A1A1A] overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={close}
              className="absolute top-4 right-4 p-2 text-[#FAFAFA]/50 hover:text-[#D4AF37] transition-colors z-10"
              aria-label="Close"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header */}
            <div className="p-8 pb-6 border-b border-[#1A1A1A]">
              <h2 className="text-2xl font-bold tracking-[0.1em] text-[#FAFAFA] uppercase mb-2">
                Book Eye Test
              </h2>
              <p className="text-sm text-[#FAFAFA]/50 tracking-wide">
                Schedule your comprehensive eye examination with our specialists.
              </p>
            </div>

            {/* Form */}
            <form
              className="p-8 space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                alert('Booking Request Sent!');
                close();
              }}
            >
              <div className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#FAFAFA]/50 mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-[#050505] border border-[#1A1A1A] px-4 py-3 text-sm text-[#FAFAFA] placeholder:text-[#FAFAFA]/20 focus:outline-none focus:border-[#D4AF37] transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#FAFAFA]/50 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    required
                    className="w-full bg-[#050505] border border-[#1A1A1A] px-4 py-3 text-sm text-[#FAFAFA] placeholder:text-[#FAFAFA]/20 focus:outline-none focus:border-[#D4AF37] transition-colors"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#FAFAFA]/50 mb-2">Preferred Date</label>
                  <input
                    type="date"
                    required
                    className="w-full bg-[#050505] border border-[#1A1A1A] px-4 py-3 text-sm text-[#FAFAFA] focus:outline-none focus:border-[#D4AF37] transition-colors [&::-webkit-calendar-picker-indicator]:invert-[1] [&::-webkit-calendar-picker-indicator]:opacity-50"
                  />
                </div>
              </div>

              {/* Checkboxes */}
              <div className="space-y-4 pt-2">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5 mt-0.5 shrink-0">
                    <input
                      type="checkbox"
                      required
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="peer appearance-none w-full h-full border border-[#1A1A1A] bg-[#050505] checked:border-[#D4AF37] checked:bg-[#D4AF37] transition-colors cursor-pointer"
                    />
                    <svg className="absolute w-3 h-3 text-[#050505] opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" viewBox="0 0 14 10" fill="none">
                      <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-xs text-[#FAFAFA]/50 leading-relaxed group-hover:text-[#FAFAFA]/70 transition-colors">
                    I agree to the{' '}
                    <Link href="/terms-of-service" onClick={close} className="text-[#D4AF37] hover:underline">Terms of Service</Link>
                    {' '}and{' '}
                    <Link href="/privacy-policy" onClick={close} className="text-[#D4AF37] hover:underline">Privacy Policy</Link>.
                  </span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5 mt-0.5 shrink-0">
                    <input
                      type="checkbox"
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                      className="peer appearance-none w-full h-full border border-[#1A1A1A] bg-[#050505] checked:border-[#D4AF37] checked:bg-[#D4AF37] transition-colors cursor-pointer"
                    />
                    <svg className="absolute w-3 h-3 text-[#050505] opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" viewBox="0 0 14 10" fill="none">
                      <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-xs text-[#FAFAFA]/50 leading-relaxed group-hover:text-[#FAFAFA]/70 transition-colors">
                    I consent to receiving marketing communications, exclusive offers, and event invitations.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full relative inline-flex items-center justify-center px-8 py-4 text-sm font-bold tracking-[0.2em] uppercase overflow-hidden group bg-[#D4AF37] text-[#050505] hover:bg-[#E8C547] transition-all duration-500"
              >
                <span className="relative z-10">Confirm Booking</span>
                <span className="absolute inset-0 bg-white/20 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
