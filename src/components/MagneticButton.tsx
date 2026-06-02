'use client';

import { useRef, useState } from 'react';
import { motion } from 'motion/react';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export default function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  variant = 'primary',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current!.getBoundingClientRect();
    const x = (clientX - left - width / 2) * 0.35;
    const y = (clientY - top - height / 2) * 0.35;
    setPosition({ x, y });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  const baseStyles = {
    primary:
      'bg-[#D4AF37] text-[#050505] hover:bg-[#E8C547] border border-[#D4AF37] cursor-pointer',
    secondary:
      'bg-transparent text-[#D4AF37] border border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 cursor-pointer',
    ghost:
      'bg-transparent text-[#FAFAFA] border border-[#FAFAFA]/20 hover:border-[#D4AF37]/50 hover:text-[#D4AF37] cursor-pointer',
  };

  const Tag = href ? 'a' : 'button';

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block"
    >
      <Tag
        href={href}
        onClick={onClick}
        className={`relative inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold tracking-[0.25em] uppercase transition-all duration-500 overflow-hidden group ${baseStyles[variant]} ${className}`}
      >
        <span className="relative z-10">{children}</span>
        <span className="absolute inset-0 bg-white/10 scale-0 group-hover:scale-100 rounded-full transition-transform duration-700" />
      </Tag>
    </motion.div>
  );
}
