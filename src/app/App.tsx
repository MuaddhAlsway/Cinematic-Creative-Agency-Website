import { useEffect } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { LanguageToggle } from './components/LanguageToggle';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { InteractiveSection } from './components/InteractiveSection';
import { MarqueeSection } from './components/MarqueeSection';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';

export default function App() {
  useEffect(() => {
    // Smooth scroll setup
    window.scrollTo(0, 0);
  }, []);

  return (
    <LanguageProvider>
      <div 
        className="text-white overflow-x-hidden"
        style={{
          backgroundImage: 'url(/OIP.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          minHeight: '100vh'
        }}
      >
        <LanguageToggle />
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <InteractiveSection />
        <MarqueeSection />
        <CTASection />
        <Footer />
      </div>
    </LanguageProvider>
  );
}
