'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Fashion Designer',
    text: 'SPEXHOUSE completely transformed my eyewear experience. The collection is stunning, and the personal styling advice helped me find frames that perfectly match my aesthetic. A true luxury experience in Bengaluru.',
    rating: 5,
  },
  {
    name: 'Rahul Mehta',
    role: 'Tech Executive',
    text: 'The precision of their eye testing and the quality of prescription lenses is unmatched. I\'ve been wearing glasses for 20 years, and SPEXHOUSE is the best optical experience I\'ve ever had.',
    rating: 5,
  },
  {
    name: 'Anjali Reddy',
    role: 'Marketing Director',
    text: 'From the moment you walk in, you feel the premium experience. The staff is incredibly knowledgeable, and the brand selection rivals any international boutique. My go-to for all eyewear needs.',
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    role: 'Entrepreneur',
    text: 'I discovered SPEXHOUSE through a recommendation and now I can\'t go anywhere else. The designer frames, expert consultation, and aftercare service make it a complete luxury package.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-32 md:py-44 bg-[#050505] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-[#D4AF37]/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 text-[#D4AF37]/80 text-xs tracking-[0.5em] uppercase mb-6"
          >
            <span className="w-8 h-[1px] bg-[#D4AF37]/50" />
            Testimonials
            <span className="w-8 h-[1px] bg-[#D4AF37]/50" />
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-[#FAFAFA]"
          >
            What Our Clients{' '}
            <span className="bg-gradient-to-r from-[#D4AF37] via-[#E8C547] to-[#D4AF37] bg-clip-text text-transparent">
              Say
            </span>
          </motion.h2>
        </div>

        {/* Testimonial Card */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Quote */}
              <div className="text-[#D4AF37]/20 text-8xl font-serif mb-4 leading-none">&ldquo;</div>

              <p className="text-xl md:text-2xl lg:text-3xl text-[#FAFAFA]/80 leading-relaxed mb-10 font-light max-w-3xl mx-auto">
                {testimonials[active].text}
              </p>

              {/* Stars */}
              <div className="flex items-center justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-[#D4AF37]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Author */}
              <div>
                <div className="text-[#FAFAFA] font-semibold tracking-wide">
                  {testimonials[active].name}
                </div>
                <div className="text-[#FAFAFA]/40 text-sm tracking-[0.15em] uppercase mt-1">
                  {testimonials[active].role}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Dots */}
          <div className="flex items-center justify-center gap-3 mt-12">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-2 h-2 rounded-full transition-all duration-500 cursor-pointer ${
                  active === i
                    ? 'bg-[#D4AF37] w-8'
                    : 'bg-[#FAFAFA]/20 hover:bg-[#FAFAFA]/40'
                }`}
                aria-label={`View testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
