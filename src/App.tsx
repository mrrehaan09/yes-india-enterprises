import { useState, useEffect } from 'react';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { ProcessSection } from './components/sections/ProcessSection';
import { IndustriesSection } from './components/sections/IndustriesSection';
import { ServiceAreasSection } from './components/sections/ServiceAreasSection';
import { KnowledgeHub } from './components/sections/KnowledgeHub';
import { FAQSection } from './components/sections/FAQSection';
import { ContactCTA } from './components/sections/ContactCTA';
import { Footer } from './components/layout/Footer';
import { MobileBottomBar } from './components/ui/MobileBottomBar';

function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  // Fix initial page load / scroll position restoration bug
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Scroll to top or handle initial URL hash fragment
    const hash = window.location.hash;
    if (hash) {
      const targetId = hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          const offset = 80;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 300);
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
      });
    }
  }, []);

  const handleServiceSelect = (serviceName: string) => {
    setSelectedService(serviceName);
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text flex flex-col font-sans select-none antialiased pb-16 lg:pb-0 transition-colors duration-300">
      {/* Top contact numbers & active network tag */}
      <AnnouncementBar />

      {/* Main navigation header */}
      <Navbar />

      <main className="flex-1">
        {/* Immersive responsive Two-Column Hero containing QuoteForm */}
        <HeroSection selectedService={selectedService} />

        {/* Core Capabilities */}
        <ServicesSection onServiceSelect={handleServiceSelect} />

        {/* Proof of Credibility (audited claims) */}
        <WhyChooseUs />

        {/* Workflow Process */}
        <ProcessSection />

        {/* Served industrial sectors */}
        <IndustriesSection />

        {/* Service availability / Delhi NCR Coverage Network */}
        <ServiceAreasSection />

        {/* Knowledge hub / search index */}
        <KnowledgeHub />

        {/* Accordion FAQs */}
        <FAQSection />

        {/* Final Conversion call-to-action */}
        <ContactCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile action bar */}
      <MobileBottomBar />
    </div>
  );
}

export default App;
