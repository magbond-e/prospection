import { MotionConfig } from 'framer-motion';
import { salonConfig } from '@salon/config';
import { SalonProvider } from '@/context/SalonContext';
import { CustomCursor, EntryLoader } from '@/components/motion/MotionPrimitives';
import { Header } from '@/components/sections/Header';
import { HeroSection } from '@/components/sections/HeroSection';
import { MarqueeSection } from '@/components/sections/MarqueeSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { TeamSection } from '@/components/sections/TeamSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { BookingSection } from '@/components/sections/BookingSection';
import { InfoSection } from '@/components/sections/InfoSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { Footer } from '@/components/sections/Footer';
import { FloatingActions } from '@/components/sections/FloatingActions';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SalonProvider config={salonConfig}>
        <EntryLoader salonName={salonConfig.identity.name} />
        <CustomCursor />

        <div className="min-h-screen bg-bg text-fg font-body antialiased selection:bg-accent/30">
          <Header />

          <main id="main-content">
            <HeroSection />
            <MarqueeSection />
            <AboutSection />
            <ServicesSection />
            <GallerySection />
            <TeamSection />
            <ReviewsSection />
            <BookingSection />
            <InfoSection />
            <FaqSection />
          </main>

          <Footer />
          <FloatingActions />
        </div>
      </SalonProvider>
    </MotionConfig>
  );
}

export default App;

