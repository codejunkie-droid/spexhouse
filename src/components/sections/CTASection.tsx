'use client';

import { useRef } from 'react';
import { motion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import MagneticButton from '@/components/MagneticButton';

export default function CTASection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.to('.cta-glow', {
      scale: 1.2,
      opacity: 0.08,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="book"
      className="relative py-32 md:py-44 bg-[#050505] overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      {/* Glow effects */}
      <div className="cta-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#D4AF37]/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-3 text-[#D4AF37]/80 text-xs tracking-[0.5em] uppercase mb-8">
            <span className="w-12 h-[1px] bg-[#D4AF37]/50" />
            Begin Your Journey
            <span className="w-12 h-[1px] bg-[#D4AF37]/50" />
          </span>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#FAFAFA] mb-6 leading-[1.1]">
            Your Perfect Vision
            <br />
            <span className="bg-gradient-to-r from-[#D4AF37] via-[#E8C547] to-[#D4AF37] bg-clip-text text-transparent">
              Starts Here
            </span>
          </h2>

          <p className="text-lg md:text-xl text-[#FAFAFA]/50 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            Experience luxury eyewear and precision eye care at SPEXHOUSE.
            Book your appointment today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <MagneticButton href="#book" variant="primary">
              Book Appointment
            </MagneticButton>
            <MagneticButton
              href="https://wa.me/919876543210?text=Hi%20SPEXHOUSE%2C%20I%20would%20like%20to%20book%20an%20appointment."
              variant="secondary"
            >
              WhatsApp Us
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
