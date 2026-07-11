import React from 'react';
import { Button } from '../ui/Button';
import { Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { businessConfig } from '../../config/business';
import { scrollToConsultation } from '../../utils/navigation';

export const ContactCTA: React.FC = () => {
  const { phone, phoneHref, whatsappUrl, ncrGridStatusLabel } = businessConfig;

  return (
    <section 
      id="contact" 
      className="w-full py-12 lg:py-16 xl:py-20 px-4 sm:px-6 lg:px-8 xl:px-10 relative overflow-hidden bg-brand-bg transition-colors duration-300 scroll-mt-20"
    >
      {/* Glow Layer */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-amber-500/5 blur-[140px] pointer-events-none" />

      {/* Expanded Container Width to 1440px */}
      <div className="max-w-[1440px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-brand-card border border-brand-border rounded-3xl p-8 md:p-12 text-center tech-grid relative shadow-2xl overflow-hidden transition-colors duration-300"
        >
          {/* Corner Tabs */}
          <div className="absolute top-0 left-0 w-8 h-[1px] bg-amber-500" />
          <div className="absolute top-0 left-0 w-[1px] h-8 bg-amber-500" />
          <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-amber-500" />
          <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-amber-500" />

          {/* Service status tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-bg border border-brand-border rounded-full mb-6 transition-colors duration-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[10px] font-mono tracking-widest text-brand-text font-bold uppercase">
              {ncrGridStatusLabel}
            </span>
          </div>

          {/* Headings */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-brand-text uppercase tracking-tight mb-4 leading-tight">
            Need Reliable Power Support?
          </h2>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed font-sans max-w-2xl mx-auto mb-10">
            Whether you need to sell an old generator, arrange temporary rental power, or resolve a breakdown, connect with YES INDIA ENTERPRISES. We coordinate prompt support responses.
          </p>

          {/* CTA Grid */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            
            {/* Primary Scroll CTA */}
            <Button
              variant="primary"
              onClick={() => scrollToConsultation()}
              className="w-full sm:w-auto group animate-none focus:ring-2 focus:ring-amber-500"
            >
              Get Expert Consultation
              <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>

            {/* Direct Phone Dial */}
            <a href={phoneHref} className="w-full sm:w-auto">
              <Button variant="secondary" fullWidth className="gap-2 font-mono focus:ring-2 focus:ring-amber-500">
                <Phone className="w-4 h-4 text-amber-500 fill-current" /> Call {phone}
              </Button>
            </a>

            {/* Direct WhatsApp Chat */}
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full sm:w-auto"
            >
              <Button variant="outline" fullWidth className="gap-2 focus:ring-2 focus:ring-amber-500">
                <MessageSquare className="w-4 h-4 text-emerald-400" /> Chat on WhatsApp
              </Button>
            </a>

          </div>

          <p className="text-[10px] text-brand-muted font-mono tracking-wide mt-8">
            Coordinated dispatch operations based in Delhi NCR
          </p>

        </motion.div>
      </div>
    </section>
  );
};
export default ContactCTA;
