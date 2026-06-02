'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const collections = [
  {
    title: 'Designer Frames',
    description: 'Luxury styles for modern professionals.',
    image: '/images/designer-frames.png',
    accent: 'from-[#D4AF37]/20',
  },
  {
    title: 'Sunglasses Collection',
    description: 'Premium UV protection with iconic designs.',
    image: '/images/sunglasses-collection.png',
    accent: 'from-[#D4AF37]/15',
  },
  {
    title: 'Contact Lenses',
    description: 'Comfort, clarity, and convenience.',
    image: '/images/contact-lenses.png',
    accent: 'from-blue-500/15',
  },
  {
    title: 'Prescription Lenses',
    description: 'Advanced lens technology customized for every lifestyle.',
    image: '/images/designer-frames.png',
    accent: 'from-[#D4AF37]/10',
  },
];

export default function CollectionsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.collection-card', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
      y: 80,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="collections"
      className="relative py-32 md:py-44 bg-[#0A0A0A] overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 text-[#D4AF37]/80 text-xs tracking-[0.5em] uppercase mb-6"
          >
            <span className="w-8 h-[1px] bg-[#D4AF37]/50" />
            Featured Collections
            <span className="w-8 h-[1px] bg-[#D4AF37]/50" />
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#FAFAFA]"
          >
            Curated for{' '}
            <span className="bg-gradient-to-r from-[#D4AF37] via-[#E8C547] to-[#D4AF37] bg-clip-text text-transparent">
              Perfection
            </span>
          </motion.h2>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {collections.map((item) => (
            <div
              key={item.title}
              className="collection-card group relative overflow-hidden bg-[#111111] border border-[#1A1A1A] hover:border-[#D4AF37]/30 transition-all duration-700 cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-72 md:h-80 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Content */}
              <div className="relative p-8">
                <h3 className="text-xl md:text-2xl font-bold text-[#FAFAFA] mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-[#FAFAFA] text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <div className="flex items-center gap-2 text-[#D4AF37] text-xs tracking-[0.2em] uppercase group-hover:gap-4 transition-all duration-300">
                  <span>Explore</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </div>
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                <div className="absolute top-0 right-0 w-[1px] h-8 bg-[#D4AF37]/0 group-hover:bg-[#D4AF37]/50 transition-colors duration-500" />
                <div className="absolute top-0 right-0 w-8 h-[1px] bg-[#D4AF37]/0 group-hover:bg-[#D4AF37]/50 transition-colors duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
