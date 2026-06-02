'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-[#1A1A1A] z-10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="text-2xl font-bold tracking-[0.3em] text-[#FAFAFA] uppercase">
                SPEX<span className="text-[#D4AF37]">HOUSE</span>
              </span>
            </Link>
            <p className="text-[#FAFAFA]/40 text-sm leading-relaxed mb-6">
              Bengaluru&apos;s premium eyewear destination. Where vision meets luxury.
            </p>
            <div className="flex items-center gap-4">
              {/* Social Icons */}
              {['Instagram', 'Facebook', 'Google'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 flex items-center justify-center border border-[#1A1A1A] text-[#FAFAFA]/40 hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all duration-300 text-xs uppercase tracking-wider"
                  aria-label={social}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-[#D4AF37]/80 mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Collections', 'About', 'Eye Test', 'Brands', 'Visit Us'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-sm text-[#FAFAFA]/40 hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-[#D4AF37]/80 mb-6">Services</h3>
            <ul className="space-y-3">
              {[
                'Eye Examination',
                'Frame Styling',
                'Lens Customization',
                'Contact Lenses',
                'Sunglasses',
              ].map((service) => (
                <li key={service}>
                  <span className="text-sm text-[#FAFAFA]/40">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-[#D4AF37]/80 mb-6">Contact</h3>
            <div className="space-y-4">
              <p className="text-sm text-[#FAFAFA]/40 leading-relaxed">
                421, 27th Main Road,<br />
                HSR Layout,<br />
                Bengaluru 560102
              </p>
              <p className="text-sm text-[#FAFAFA]/40">
                11:00 AM – 9:30 PM
              </p>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#D4AF37]/70 hover:text-[#D4AF37] transition-colors duration-300"
              >
                <span>💬</span>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#FAFAFA]/30 tracking-wide">
            © {new Date().getFullYear()} SPEXHOUSE. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-[#FAFAFA]/30">
            <Link href="/privacy-policy" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-[#D4AF37] transition-colors">Terms of Service</Link>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#FAFAFA]/30">
            <span>★★★★★</span>
            <span>4.9 on Google Reviews</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
