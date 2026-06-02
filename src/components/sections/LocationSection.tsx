'use client';

import { motion } from 'motion/react';
import MagneticButton from '@/components/MagneticButton';

export default function LocationSection() {
  return (
    <section id="location" className="relative py-32 md:py-44 bg-[#050505] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden border border-[#1A1A1A]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.9062775674166!2d77.63!3d12.91!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzM2LjAiTiA3N8KwMzcnNDguMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(50%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SPEXHOUSE location on Google Maps"
                className="absolute inset-0"
              />
              <div className="absolute inset-0 pointer-events-none border border-[#D4AF37]/10" />
            </div>
            <div className="absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2 border-[#D4AF37]/30 pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-2 border-r-2 border-[#D4AF37]/30 pointer-events-none" />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-3 text-[#D4AF37]/80 text-xs tracking-[0.5em] uppercase mb-6">
              <span className="w-8 h-[1px] bg-[#D4AF37]/50" />
              Find Us
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-[#FAFAFA] mb-8">
              Visit{' '}
              <span className="bg-gradient-to-r from-[#D4AF37] via-[#E8C547] to-[#D4AF37] bg-clip-text text-transparent">
                SPEXHOUSE
              </span>
            </h2>

            <div className="space-y-8">
              {/* Address */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-[#D4AF37]/10 text-[#D4AF37]">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#FAFAFA] font-semibold mb-1">Address</h3>
                  <p className="text-[#FAFAFA]/50 text-sm leading-relaxed">
                    421, 27th Main Road,<br />
                    HSR Layout,<br />
                    Bengaluru 560102
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-[#D4AF37]/10 text-[#D4AF37]">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#FAFAFA] font-semibold mb-1">Business Hours</h3>
                  <p className="text-[#FAFAFA]/50 text-sm">
                    11:00 AM – 9:30 PM<br />
                    <span className="text-[#D4AF37]/60 text-xs tracking-wider uppercase">Open 7 days a week</span>
                  </p>
                </div>
              </div>

              {/* Contact */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-[#D4AF37]/10 text-[#D4AF37]">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#FAFAFA] font-semibold mb-1">Contact</h3>
                  <p className="text-[#FAFAFA]/50 text-sm">Call or WhatsApp us for instant styling booking</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mt-10">
              <MagneticButton
                href="https://maps.google.com/?q=12.91,77.63"
                variant="secondary"
              >
                Get Directions
              </MagneticButton>
              <MagneticButton
                href="https://wa.me/919876543210?text=Hi%20SPEXHOUSE%2C%20I%20would%20like%20to%20book%20an%20appointment."
                variant="primary"
              >
                WhatsApp Us
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
