'use client';

import Image from 'next/image';
import { motion } from 'motion/react';

const features = [
  {
    title: 'Premium Ambience',
    description: 'A luxury retail environment designed for an immersive eyewear experience.',
  },
  {
    title: 'Expert Staff',
    description: 'Trained professionals who understand fashion, optics, and your unique needs.',
  },
  {
    title: 'Designer Collections',
    description: 'Handpicked international brands and exclusive designer frames.',
  },
  {
    title: 'Personalized Service',
    description: 'One-on-one attention for frame selection, fitting, and styling.',
  },
];

export default function StoreExperienceSection() {
  return (
    <section className="relative py-32 md:py-44 bg-[#0A0A0A] overflow-hidden">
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
            The Experience
            <span className="w-8 h-[1px] bg-[#D4AF37]/50" />
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#FAFAFA]"
          >
            The Store{' '}
            <span className="bg-gradient-to-r from-[#D4AF37] via-[#E8C547] to-[#D4AF37] bg-clip-text text-transparent">
              Experience
            </span>
          </motion.h2>
        </div>

        {/* Gallery + Features */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Gallery Grid */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative aspect-[3/4] overflow-hidden col-span-2"
            >
              <Image
                src="/images/store-interior.png"
                alt="SPEXHOUSE store interior"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/50 to-transparent" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="relative aspect-square overflow-hidden"
            >
              <Image
                src="/images/designer-frames.png"
                alt="Designer frames display"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/50 to-transparent" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="relative aspect-square overflow-hidden"
            >
              <Image
                src="/images/sunglasses-collection.png"
                alt="Sunglasses collection"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/50 to-transparent" />
            </motion.div>
          </div>

          {/* Features */}
          <div className="space-y-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="group flex gap-6 items-start p-6 bg-[#111111]/50 border border-[#1A1A1A] hover:border-[#D4AF37]/20 transition-all duration-500"
              >
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-[#D4AF37]/20 text-[#D4AF37] text-lg font-bold">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#FAFAFA] mb-1 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#FAFAFA]/40 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
