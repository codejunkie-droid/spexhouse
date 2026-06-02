import type { Metadata } from 'next';
import './globals.css';
import BookingModal from '@/components/BookingModal';

export const metadata: Metadata = {
  title: 'SPEXHOUSE | Premium Eyewear & Advanced Vision Care | HSR Layout, Bengaluru',
  description:
    'Experience luxury vision and style at SPEXHOUSE, Bengaluru\'s premium eyewear destination in HSR Layout. Explore curated designer frames, sunglasses, and precision lenses with expert eye care.',
  keywords: [
    'luxury eyewear',
    'optical store HSR Layout',
    'premium sunglasses Bengaluru',
    'designer frames',
    'precision eye testing',
    'best optician HSR Layout',
    'contact lenses Bengaluru',
    'SPEXHOUSE HSR Layout',
  ],
  authors: [{ name: 'SPEXHOUSE' }],
  creator: 'SPEXHOUSE',
  publisher: 'SPEXHOUSE',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://specshouse.in',
    title: 'SPEXHOUSE | Premium Eyewear & Advanced Vision Care',
    description:
      'Experience luxury vision and style at SPEXHOUSE, Bengaluru\'s premium eyewear destination in HSR Layout.',
    siteName: 'SPEXHOUSE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SPEXHOUSE | Premium Eyewear & Advanced Vision Care',
    description:
      'Experience luxury vision and style at SPEXHOUSE, Bengaluru\'s premium eyewear destination in HSR Layout.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full bg-[#050505] text-[#FAFAFA] antialiased selection:bg-[#D4AF37] selection:text-[#050505]">
        {children}
        <BookingModal />
      </body>
    </html>
  );
}
