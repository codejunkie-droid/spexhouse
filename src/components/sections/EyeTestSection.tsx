'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from '@/components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Digital Eye Testing',
    description: 'Advanced computerized vision analysis with state-of-the-art equipment for precise diagnostics.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Expert Consultation',
    description: 'One-on-one sessions with certified optometrists to understand your unique vision needs.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Frame Styling Session',
    description: 'Personalized frame selection guided by our styling experts to complement your face shape and style.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Lens Personalization',
    description: 'Custom lens crafting with advanced coatings, blue-light protection, and precision optics.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L12 12m6.894 5.785l-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864l-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495" />
      </svg>
    ),
  },
];

export default function EyeTestSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.eye-test-card', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 70%',
      },
      x: -60,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="eye-test"
      className="relative py-32 md:py-44 bg-[#0A0A0A] overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-[#D4AF37]/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/eye-testing.png"
                alt="Advanced digital eye testing at SPEXHOUSE"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/40 to-transparent" />
            </div>
            <div className="absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-[#D4AF37]/30 pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-2 border-r-2 border-[#D4AF37]/30 pointer-events-none" />
          </motion.div>

          {/* Steps */}
          <div className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-3 text-[#D4AF37]/80 text-xs tracking-[0.5em] uppercase mb-6">
              <span className="w-8 h-[1px] bg-[#D4AF37]/50" />
              The Experience
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-[#FAFAFA] mb-4">
              Precision Vision{' '}
              <span className="bg-gradient-to-r from-[#D4AF37] via-[#E8C547] to-[#D4AF37] bg-clip-text text-transparent">
                Technology
              </span>
            </h2>

            <p className="text-[#FAFAFA]/50 mb-10 leading-relaxed">
              Experience a comprehensive eye care journey designed to deliver perfect vision and unmatched comfort.
            </p>

            <div className="space-y-6">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="eye-test-card group flex gap-5 p-5 bg-[#111111]/80 border border-[#1A1A1A] hover:border-[#D4AF37]/30 transition-all duration-500 cursor-pointer"
                >
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-[#D4AF37]/10 text-[#D4AF37] group-hover:bg-[#D4AF37]/20 transition-colors duration-300">
                    {step.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs text-[#D4AF37]/50 tracking-widest">{step.number}</span>
                      <h3 className="text-lg font-semibold text-[#FAFAFA] group-hover:text-[#D4AF37] transition-colors duration-300">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#FAFAFA]/40 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <MagneticButton href="#book" variant="primary">
                Book Your Eye Test
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
