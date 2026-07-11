import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../../data/faqs';
import { SectionHeading } from '../ui/SectionHeading';
import { motion, AnimatePresence } from 'framer-motion';
import { staggerContainer, staggerItem } from '../../utils/motion';

export const FAQSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleAccordion = (id: string) => {
    setOpenIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleAccordion(id);
    }
  };

  return (
    <section className="w-full py-12 lg:py-16 xl:py-20 px-4 sm:px-6 lg:px-8 xl:px-10 relative overflow-hidden bg-brand-card/10 border-t border-brand-border transition-colors duration-300">
      <div className="absolute top-1/2 left-3/4 w-[350px] h-[350px] rounded-full bg-amber-500/5 blur-[100px] pointer-events-none" />

      {/* Expanded Container Width to 1440px */}
      <div className="max-w-[1440px] mx-auto">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          highlightWords={['Asked', 'Questions']}
          subtitle="Quick answers regarding asset purchase, rental agreements, maintenance, and regional service coverage."
        />

        {/* Accordions container staggered on page entrance */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer(0.06)}
          className="max-w-4xl mx-auto mt-10 space-y-4"
        >
          {faqs.map((faq) => {
            const isOpen = !!openIds[faq.id];
            
            return (
              <motion.div
                key={faq.id}
                variants={staggerItem(12)}
                className="bg-brand-card border border-brand-border rounded-xl overflow-hidden transition-all duration-300 hover:border-amber-500/30"
              >
                {/* Accordion Trigger */}
                <button
                  type="button"
                  onClick={() => toggleAccordion(faq.id)}
                  onKeyDown={(e) => handleKeyDown(e, faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  className="w-full flex items-center justify-between text-left p-5 sm:p-6 focus:outline-none focus:bg-brand-card-hover/40 cursor-pointer transition-colors duration-300"
                >
                  <span className="font-sans font-bold text-sm sm:text-base text-brand-text uppercase tracking-wide pr-4">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-brand-bg border border-brand-border flex items-center justify-center text-brand-muted shrink-0 transition-colors duration-300">
                    <ChevronDown 
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-amber-500' : 'rotate-0 text-brand-muted'
                      }`} 
                    />
                  </div>
                </button>

                {/* Accordion Answer Content (Smooth height & opacity transforms) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-brand-muted font-sans leading-relaxed border-t border-brand-border/40 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
export default FAQSection;
