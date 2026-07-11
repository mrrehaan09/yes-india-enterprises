import React from 'react';
import { QuoteForm } from './QuoteForm';
import { MetricCard } from '../ui/MetricCard';
import { ArrowRight, Phone, ShieldCheck, Compass, Settings } from 'lucide-react';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';
import { businessConfig } from '../../config/business';
import { scrollToConsultation } from '../../utils/navigation';
import { fadeIn, fadeUp, scaleIn, slideFromRight, staggerContainer, staggerItem } from '../../utils/motion';

interface HeroSectionProps {
  selectedService?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ selectedService }) => {
  const { phone, phoneHref, ncrGridStatusLabel } = businessConfig;

  const metrics = [
    { value: 'NCR Coverage', label: 'Regional Stations' },
    { value: 'Verified Sourcing', label: 'Generator Brands' },
    { value: 'Active Support', label: 'Technical Helpline' }
  ];

  return (
    <section className="relative w-full py-10 lg:py-12 xl:py-14 px-4 sm:px-6 lg:px-8 xl:px-10 overflow-hidden bg-brand-bg transition-colors duration-300">
      
      {/* Schematic layout line drawing background with slow floating drift animation */}
      <motion.div 
        animate={{ y: [0, -10, 0], rotate: [0, 0.5, 0] }}
        transition={{ repeat: Infinity, duration: 15, ease: 'easeInOut' }}
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.05] dark:opacity-[0.03] select-none"
      >
        <svg className="w-full h-full min-w-[1200px] text-brand-text" viewBox="0 0 1200 700" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="1000" cy="450" r="180" strokeDasharray="6 6" />
          <circle cx="1000" cy="450" r="120" />
          <circle cx="1000" cy="450" r="50" />
          <line x1="1000" y1="200" x2="1000" y2="700" />
          <line x1="800" y1="450" x2="1200" y2="450" />
          <rect x="830" y="150" width="90" height="130" rx="6" />
          <line x1="875" y1="280" x2="1000" y2="450" strokeWidth="3" />
          <rect x="680" y="180" width="90" height="130" rx="6" />
          <line x1="725" y1="310" x2="1000" y2="450" strokeWidth="3" />
          <path d="M100 120h300v250H100z" />
          <path d="M150 170h200v100H150z" fill="currentColor" opacity="0.08" />
          <circle cx="450" cy="280" r="40" />
          <line x1="450" y1="240" x2="450" y2="320" />
          <path d="M430 300l40-40" strokeWidth="2.5" />
        </svg>
      </motion.div>

      {/* Amber radial ambient lighting overlay drifting ambiently */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], x: [0, 15, 0], y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[140px] pointer-events-none" 
      />

      {/* Content Container */}
      <div className="max-w-[1440px] mx-auto relative z-10">
        
        {/* Parent animation wrapper coordinates children reveals */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer(0.08, 0.1)}
          className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(380px,0.85fr)] gap-10 xl:gap-12 items-center"
        >
          
          {/* Left Column: Heading and Details */}
          <div className="space-y-6 md:space-y-8">
            
            {/* Custom SVG logo badge for active grid status */}
            <motion.div 
              variants={fadeUp(0.5, 0, 12)}
              className="inline-flex items-center gap-2 px-3 py-1 bg-brand-card border border-brand-border rounded-md select-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 status-pulse-dot" />
              <span className="text-[10px] font-mono tracking-widest text-brand-text font-bold uppercase">
                {ncrGridStatusLabel}
              </span>
            </motion.div>

            {/* Headline and Service Line styled with gold text shine sweep */}
            <div className="space-y-3.5 overflow-hidden">
              <motion.h1 
                variants={fadeUp(0.6, 0.05, 20)}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.25rem] xl:text-[2.75rem] xl:leading-[1.15] font-heading font-black tracking-tight uppercase text-brand-text"
              >
                Delhi NCR’s Complete <br />
                <span className="light-sweep-text inline-block">Generator Solutions</span> Partner
              </motion.h1>
              
              <motion.div 
                variants={scaleIn(0.5, 0.1, 0.97)}
                className="text-sm sm:text-base md:text-lg font-mono font-bold tracking-widest text-amber-500 uppercase border-y border-brand-border/40 py-2 inline-block"
              >
                BUY • SELL • RENT • REPAIR
              </motion.div>
            </div>

            {/* Subtext description */}
            <motion.p 
              variants={fadeUp(0.6, 0.15, 16)}
              className="text-sm sm:text-base text-brand-muted font-sans leading-relaxed max-w-xl"
            >
              From buying and selling pre-owned generators to rental power and expert repair support, YES INDIA ENTERPRISES provides practical generator solutions for businesses across Delhi NCR.
            </motion.p>

            {/* Key Service Highlights Checklines (Staggered reveals) */}
            <motion.div 
              variants={staggerContainer(0.06, 0.2)}
              className="space-y-3 border-y border-brand-border py-4 my-2"
            >
              {[
                'Buy & Sell Pre-Owned Generators',
                'Silent Generators on Rent / Hire',
                'Generator Repair, Servicing & Maintenance'
              ].map((highlight, idx) => (
                <motion.div 
                  key={idx} 
                  variants={staggerItem(8)}
                  className="flex items-start gap-3"
                >
                  <ShieldCheck className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-sans font-medium text-brand-text">
                    {highlight}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Actions CTAs */}
            <motion.div 
              variants={fadeUp(0.5, 0.35, 12)}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                variant="primary"
                onClick={() => scrollToConsultation()}
                className="group w-full sm:w-auto"
              >
                Get Expert Consultation
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <a href={phoneHref} className="w-full sm:w-auto">
                <Button variant="secondary" fullWidth className="gap-2 font-mono">
                  <Phone className="w-4 h-4 text-amber-500 fill-current" /> {phone}
                </Button>
              </a>
            </motion.div>

            {/* Compact Technical Indicators */}
            <motion.div 
              variants={fadeIn(0.5, 0.45)}
              className="flex flex-wrap gap-4 text-[10px] font-mono text-brand-muted uppercase tracking-widest pt-2"
            >
              <span className="flex items-center gap-1.5"><Settings className="w-3.5 h-3.5" /> CPCB II Targets</span>
              <span className="flex items-center gap-1.5"><Compass className="w-3.5 h-3.5" /> NCR Support Station</span>
            </motion.div>

            {/* Metrics cards row */}
            <motion.div 
              variants={staggerContainer(0.06, 0.5)}
              className="grid grid-cols-3 gap-4 pt-4 border-t border-brand-border"
            >
              {metrics.map((m, idx) => (
                <MetricCard key={idx} value={m.value} label={m.label} index={idx} />
              ))}
            </motion.div>

          </div>

          {/* Right Column: Custom Quote Form with slide in animations */}
          <motion.div 
            variants={slideFromRight(0.7, 0.2, 40)}
            className="w-full" 
            id="quote-form"
          >
            <QuoteForm prefilledService={selectedService} />
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};
export default HeroSection;
