'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import MagneticButton from '@/components/MagneticButton';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from('.hero-line', {
      y: 120,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      stagger: 0.15,
    })
    .from('.hero-sub', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5')
    .from('.hero-desc', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.4')
    .from('.hero-cta', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
    }, '-=0.3')
    .from('.hero-trust', {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power3.out',
    }, '-=0.2');
  }, { scope: containerRef });

  const trustItems = [
    { icon: '★', text: '4.9 Google Rating' },
    { icon: '👤', text: '400+ Happy Clients' },
    { icon: '✦', text: 'Premium Brands' },
    { icon: '👁', text: 'Expert Eye Care' },
  ];

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-eyewear.png"
          alt="Premium luxury eyewear floating in cinematic dark environment"
          fill
          priority
          className="object-cover opacity-80"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-[#050505]/30 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/60 via-transparent to-[#050505]/60" />
      </div>

      {/* Floating Light Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-[#D4AF37]/3 rounded-full blur-[100px] animate-pulse pointer-events-none" style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-24">
        {/* Pre-title */}
        <div className="hero-line mb-6">
          <span className="inline-flex items-center gap-3 text-[#D4AF37]/80 text-xs tracking-[0.5em] uppercase">
            <span className="w-8 h-[1px] bg-[#D4AF37]/50" />
            Bengaluru&apos;s Premium Eyewear Destination
            <span className="w-8 h-[1px] bg-[#D4AF37]/50" />
          </span>
        </div>

        {/* Main Headline */}
        <h1 ref={titleRef} className="mb-8">
          <div className="overflow-hidden">
            <span className="hero-line block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-[-0.02em] text-[#FAFAFA] leading-[0.9] uppercase">
              SEE BEYOND
            </span>
          </div>
          <div className="overflow-hidden">
            <span className="hero-line block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-[-0.02em] leading-[0.9] uppercase">
              <span className="bg-gradient-to-r from-[#D4AF37] via-[#E8C547] to-[#D4AF37] bg-clip-text text-transparent">
                ORDINARY
              </span>
            </span>
          </div>
        </h1>

        {/* Subtitle */}
        <p className="hero-sub text-xs md:text-sm tracking-[0.3em] uppercase text-[#FAFAFA]/50 mb-6">
          Premium Eyewear • Advanced Vision Care • Luxury Brands
        </p>

        {/* Description */}
        <p className="hero-desc max-w-2xl mx-auto text-base md:text-lg text-[#FAFAFA]/60 leading-relaxed mb-10">
          Discover Bengaluru&apos;s premium eyewear destination. Handpicked designer frames,
          precision lenses, sunglasses, contact lenses, and expert vision consultations.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          <div className="hero-cta">
            <MagneticButton href="#book" variant="primary">
              Book Eye Test
            </MagneticButton>
          </div>
          <div className="hero-cta">
            <MagneticButton href="#collections" variant="secondary">
              Explore Collection
            </MagneticButton>
          </div>
        </div>

        {/* Trust Bar */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {trustItems.map((item) => (
            <div
              key={item.text}
              className="hero-trust flex items-center gap-2 text-[#FAFAFA]/40 text-xs tracking-[0.15em] uppercase"
            >
              <span className="text-[#D4AF37]">{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-[10px] tracking-[0.4em] uppercase text-[#FAFAFA]/30">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-[#D4AF37]/50 to-transparent" />
      </motion.div>
    </section>
  );
}
