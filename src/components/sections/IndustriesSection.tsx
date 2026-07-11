import React from 'react';
import { Factory, Construction, Building2, Warehouse, Sparkles, HeartPulse, Store, AlertOctagon } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { motion } from 'framer-motion';

export const IndustriesSection: React.FC = () => {
  const industries = [
    {
      name: 'Manufacturing & Industrial Units',
      useCase: 'Preventing production floor shutdowns, equipment freezing, and heavy machinery electrical dropouts.',
      icon: <Factory className="w-5 h-5 text-amber-500" />
    },
    {
      name: 'Construction Sites',
      useCase: 'Supplying primary electrical power for heavy machinery, lighting arrays, and site workspace trailers.',
      icon: <Construction className="w-5 h-5 text-amber-500" />
    },
    {
      name: 'Commercial Buildings',
      useCase: 'Standby backup power for elevator grids, central air units, IT server infrastructure, and common lighting.',
      icon: <Building2 className="w-5 h-5 text-amber-500" />
    },
    {
      name: 'Warehouses & Logistics Hubs',
      useCase: 'Continuous energy supply for sorting centers, automated logistics pathways, and dock facilities.',
      icon: <Warehouse className="w-5 h-5 text-amber-500" />
    },
    {
      name: 'Events & Temporary Setups',
      useCase: 'Soundproof silent canopy units configured for corporate programs, outdoor exhibitions, and staging sites.',
      icon: <Sparkles className="w-5 h-5 text-amber-500" />
    },
    {
      name: 'Hospitals & Critical Care',
      useCase: 'Reliable backup systems designed for healthcare buildings, diagnostic systems, and life-support assets.',
      icon: <HeartPulse className="w-5 h-5 text-amber-500" />
    },
    {
      name: 'Offices & Retail Spaces',
      useCase: 'Standby generator hire solutions helping checkout networks, HVAC setups, and workstation grids stay active.',
      icon: <Store className="w-5 h-5 text-amber-500" />
    },
    {
      name: 'Emergency Backup Networks',
      useCase: 'Standby failover options deployed to support operations during unexpected power infrastructure failures.',
      icon: <AlertOctagon className="w-5 h-5 text-amber-500" />
    }
  ];

  return (
    <section className="w-full py-12 lg:py-16 xl:py-20 px-4 sm:px-6 lg:px-8 xl:px-10 relative overflow-hidden bg-brand-card/10 border-t border-brand-border transition-colors duration-300">
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] rounded-full bg-amber-500/5 blur-[100px] pointer-events-none" />

      {/* Expanded Container Width to 1440px */}
      <div className="max-w-[1440px] mx-auto">
        <SectionHeading
          eyebrow="Industries Served"
          title="Mission-Critical Power for Every Sector"
          highlightWords={['Mission-Critical', 'Sector']}
          subtitle="We coordinate generator options matching the specific load characteristics and safety guidelines of major industry verticals."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {industries.map((ind, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -4, borderColor: 'rgba(245, 158, 11, 0.3)' }}
              className="bg-brand-card border border-brand-border rounded-xl p-5 flex flex-col justify-between transition-all duration-300 group"
            >
              <div>
                {/* Header Icon */}
                <div className="w-10 h-10 bg-brand-bg border border-brand-border rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-500/10 group-hover:border-amber-500/40 transition-colors">
                  {ind.icon}
                </div>
                {/* Name - font-bold clean sans title */}
                <h4 className="text-sm font-sans font-bold text-brand-text uppercase tracking-wider mb-2 leading-tight">
                  {ind.name}
                </h4>
              </div>
              {/* Use Case Description */}
              <p className="text-xs text-brand-muted leading-relaxed font-sans mt-2 border-t border-brand-border/40 pt-3">
                {ind.useCase}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default IndustriesSection;
