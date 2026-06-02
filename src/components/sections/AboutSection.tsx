'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-32 md:py-44 bg-[#050505] overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute top-20 right-10 w-64 h-64 bg-[#D4AF37]/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-3 text-[#D4AF37]/80 text-xs tracking-[0.5em] uppercase mb-6">
              <span className="w-8 h-[1px] bg-[#D4AF37]/50" />
              About Us
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#FAFAFA] leading-[1.1] mb-8">
              Where Vision
              <br />
              Meets{' '}
              <span className="bg-gradient-to-r from-[#D4AF37] via-[#E8C547] to-[#D4AF37] bg-clip-text text-transparent">
                Luxury
              </span>
            </h2>

            <p className="text-[#FAFAFA]/60 text-lg leading-relaxed mb-8">
              At SPEXHOUSE, eyewear is more than a necessity—it&apos;s a statement. Our
              curated collection combines world-class craftsmanship, fashion-forward
              design, and precision vision technology to deliver an unmatched optical
              experience.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {[
                { number: '10+', label: 'Years of Excellence' },
                { number: '50+', label: 'Premium Brands' },
                { number: '400+', label: 'Happy Customers' },
                { number: '4.9', label: 'Star Rating' },
              ].map((stat) => (
                <div key={stat.label} className="border-l border-[#D4AF37]/20 pl-4">
                  <div className="text-2xl font-bold text-[#D4AF37]">{stat.number}</div>
                  <div className="text-xs tracking-[0.15em] uppercase text-[#FAFAFA]/40 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div style={{ y, opacity }} className="relative z-10">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/store-interior.png"
                alt="SPEXHOUSE premium store interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-transparent to-transparent" />
            </div>
            {/* Gold corner accents */}
            <div className="absolute -top-4 -right-4 w-20 h-20 border-t-2 border-r-2 border-[#D4AF37]/30 pointer-events-none" />
            <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b-2 border-l-2 border-[#D4AF37]/30 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
