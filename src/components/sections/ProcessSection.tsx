import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { ClipboardList, Cpu, FileCheck, ShieldAlert } from 'lucide-react';
import { staggerContainer, staggerItem } from '../../utils/motion';

export const ProcessSection: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const steps = [
    {
      num: '01',
      title: 'Share Requirement',
      description: 'Fill out our quote form or connect via phone or WhatsApp to detail your site capacity needs.',
      icon: <ClipboardList className="w-5 h-5 text-amber-500" />
    },
    {
      num: '02',
      title: 'Technical Assessment',
      description: 'We review load profiles, starting currents, and machinery characteristics to determine requirements.',
      icon: <Cpu className="w-5 h-5 text-amber-500" />
    },
    {
      num: '03',
      title: 'Clear Recommendation',
      description: 'We propose matching solutions, detailing capacity ratings, AMC scopes, or pre-owned valuation logs.',
      icon: <FileCheck className="w-5 h-5 text-amber-500" />
    },
    {
      num: '04',
      title: 'Active Support',
      description: 'We dispatch technicians, deliver rental machinery, or coordinate the transfer of assets.',
      icon: <ShieldAlert className="w-5 h-5 text-amber-500" />
    }
  ];

  return (
    <section id="process" className="w-full py-12 lg:py-16 xl:py-20 px-4 sm:px-6 lg:px-8 xl:px-10 relative overflow-hidden bg-brand-bg transition-colors duration-300">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[150px] pointer-events-none" />

      {/* Expanded Container Width to 1440px */}
      <div className="max-w-[1440px] mx-auto">
        <SectionHeading
          eyebrow="Workflow Process"
          title="From Requirement to Reliable Power"
          highlightWords={['Reliable', 'Power']}
          subtitle="Our structured service path guarantees engineering transparency and clear, cost-effective options."
        />

        <div className="relative mt-10">
          
          {/* Connector Line for Desktop with scroll reveal progress */}
          <div className="hidden lg:block absolute top-[52px] left-[12%] right-[12%] h-[1px] bg-brand-border pointer-events-none z-0">
            <motion.div 
              className="h-full bg-amber-500/60"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            />
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-85px' }}
            variants={staggerContainer(0.12)}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
          >
            {steps.map((step, idx) => {
              const isHovered = hoveredIdx === idx;
              const isAnyHovered = hoveredIdx !== null;
              const isDimmed = isAnyHovered && !isHovered;

              return (
                <motion.div
                  key={idx}
                  variants={staggerItem(20)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`relative z-10 flex flex-col items-center text-center transition-all duration-300 group ${
                    isDimmed ? 'opacity-35 scale-[0.98]' : 'opacity-100 scale-100'
                  }`}
                >
                  {/* Step Circle with Icon */}
                  <div className="w-14 h-14 bg-brand-card border border-brand-border rounded-full flex items-center justify-center mb-6 group-hover:border-amber-500/50 group-hover:bg-amber-500/5 transition-all duration-300 shadow-lg relative">
                    {step.icon}
                    {/* Floating Step Number */}
                    <span className="absolute -top-1.5 -right-1.5 text-[9px] font-mono font-bold bg-brand-bg text-brand-muted border border-brand-border px-1.5 py-0.5 rounded-full uppercase transition-colors group-hover:border-amber-500/30 group-hover:text-amber-500">
                      {step.num}
                    </span>
                  </div>

                  {/* Step Content */}
                  <h3 className="text-sm font-sans font-bold text-brand-text uppercase tracking-widest mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-muted font-sans leading-relaxed max-w-[240px]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
};
export default ProcessSection;
