import Navbar from '@/components/Navbar';
import LenisProvider from '@/components/LenisProvider';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import CollectionsSection from '@/components/sections/CollectionsSection';
import WhyChooseSection from '@/components/sections/WhyChooseSection';
import BrandsSection from '@/components/sections/BrandsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import EyeTestSection from '@/components/sections/EyeTestSection';
import StoreExperienceSection from '@/components/sections/StoreExperienceSection';
import LocationSection from '@/components/sections/LocationSection';
import CTASection from '@/components/sections/CTASection';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-[#050505] text-[#FAFAFA] antialiased overflow-hidden">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <CollectionsSection />
          <WhyChooseSection />
          <BrandsSection />
          <TestimonialsSection />
          <EyeTestSection />
          <StoreExperienceSection />
          <LocationSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
