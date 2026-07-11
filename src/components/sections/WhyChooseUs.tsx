import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '../../utils/motion';

export const WhyChooseUs: React.FC = () => {
  const usps = [
    {
      title: 'Experienced Machinery Technicians',
      description: 'Our repair support involves mechanics experienced in electrical systems diagnostics and diesel engine maintenance.'
    },
    {
      title: 'Transparent Project Costing',
      description: 'We outline our pricing model clearly, providing itemized estimations for parts, rental agreements, and labor.'
    },
    {
      title: 'Established Local Presence',
      description: 'Operating history within Delhi NCR, collaborating with local factories, events coordinators, and commercial properties.'
    },
    {
      title: 'Regional Support Operations',
      description: 'We organize our dispatch routes to coordinate prompt transit times for maintenance calls across the NCR.'
    },
    {
      title: 'Component Diagnostics Priority',
      description: 'We carry out load audits and diagnostic reviews, recommending servicing over replacement where practical.'
    },
    {
      title: 'Lifecycle Solutions Coverage',
      description: 'We support backup systems from initial rental or sale sourcing, through AMC maintenance, to final valuation reviews.'
    }
  ];

  return (
    <section id="why-choose-us" className="w-full py-12 lg:py-16 xl:py-20 px-4 sm:px-6 lg:px-8 xl:px-10 relative overflow-hidden bg-brand-card/30 border-y border-brand-border transition-colors duration-300">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />

      {/* Expanded Container Width to 1440px */}
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading and Credibility */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Heavy-Duty Engineering Capability You Can Trust"
              highlightWords={['Trust', 'Engineering']}
              align="left"
            />
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed font-sans max-w-md">
              At YES INDIA ENTERPRISES, we strive to build long-term relationships with businesses by focusing on technical capability, clear documentation, and consistent support.
            </p>
            <div className="bg-brand-card/60 border border-brand-border p-5 rounded-xl flex items-start gap-4 max-w-md">
              <ShieldCheck className="w-8 h-8 text-amber-500 shrink-0" />
              <div>
                <h4 className="text-sm font-sans font-bold text-brand-text uppercase tracking-wide mb-1">
                  Delhi NCR Service Integrity
                </h4>
                <p className="text-xs text-brand-muted leading-relaxed">
                  We supply verified operational spare parts, maintain safety compliance protocols, and support customer uptime requirements.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: USPs Grid with staggered animations */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer(0.06)}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {usps.map((usp, idx) => (
              <motion.div
                key={idx}
                variants={staggerItem(15)}
                whileHover={{ 
                  y: -4, 
                  borderColor: 'rgba(245, 158, 11, 0.3)', 
                  boxShadow: '0 8px 24px -10px rgba(245, 158, 11, 0.05)' 
                }}
                className="bg-brand-card/45 border border-brand-border p-5 sm:p-6 rounded-xl transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-bg border border-brand-border flex items-center justify-center group-hover:border-amber-500/30 transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 group-hover:text-amber-500 transition-colors" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-sans font-bold text-brand-text uppercase tracking-wider leading-tight">
                    {usp.title}
                  </h4>
                </div>
                <p className="text-xs text-brand-muted leading-relaxed font-sans">
                  {usp.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};
export default WhyChooseUs;
