'use client';

import { motion } from 'motion/react';

const brands = [
  'RAY-BAN',
  'OAKLEY',
  'VOGUE',
  'CARRERA',
  'TOMMY HILFIGER',
  'POLICE',
  'TITAN EYE+',
  'FASTRACK',
];

export default function BrandsSection() {
  return (
    <section id="brands" className="relative py-24 bg-[#0A0A0A] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 text-[#D4AF37]/80 text-xs tracking-[0.5em] uppercase mb-6"
        >
          <span className="w-8 h-[1px] bg-[#D4AF37]/50" />
          Premium Partners
          <span className="w-8 h-[1px] bg-[#D4AF37]/50" />
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-[#FAFAFA]"
        >
          World-Class{' '}
          <span className="bg-gradient-to-r from-[#D4AF37] via-[#E8C547] to-[#D4AF37] bg-clip-text text-transparent">
            Brands
          </span>
        </motion.h2>
      </div>

      {/* Scrolling Marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10" />

        <div className="flex overflow-hidden">
          <motion.div
            className="flex shrink-0 gap-16 items-center py-4"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          >
            {[...brands, ...brands].map((brand, i) => (
              <div
                key={`${brand}-${i}`}
                className="flex-shrink-0 px-8 py-4 border border-[#1A1A1A] hover:border-[#D4AF37]/30 transition-all duration-500 group cursor-pointer"
              >
                <span className="text-xl md:text-2xl font-bold tracking-[0.3em] text-[#FAFAFA]/20 group-hover:text-[#D4AF37]/70 transition-colors duration-500 whitespace-nowrap">
                  {brand}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Second row - reverse direction */}
        <div className="flex overflow-hidden mt-4">
          <motion.div
            className="flex shrink-0 gap-16 items-center py-4"
            animate={{ x: ['-50%', '0%'] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            {[...brands.slice().reverse(), ...brands].map((brand, i) => (
              <div
                key={`rev-${brand}-${i}`}
                className="flex-shrink-0 px-8 py-4 border border-[#1A1A1A]/50 hover:border-[#D4AF37]/20 transition-all duration-500 group cursor-pointer"
              >
                <span className="text-lg md:text-xl tracking-[0.2em] text-[#FAFAFA]/10 group-hover:text-[#D4AF37]/50 transition-colors duration-500 whitespace-nowrap">
                  {brand}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
