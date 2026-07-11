import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { ServiceCard } from '../ui/ServiceCard';
import { services } from '../../data/services';
import { motion } from 'framer-motion';
import { scrollToConsultation } from '../../utils/navigation';
import { staggerContainer } from '../../utils/motion';

interface ServicesSectionProps {
  onServiceSelect: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onServiceSelect }) => {
  const handleCtaClick = (serviceId: string) => {
    let formServiceValue = 'Other Requirement';
    
    switch (serviceId) {
      case 'sale-purchase':
        formServiceValue = 'Old Generator Sale';
        break;
      case 'rental-hire':
        formServiceValue = 'Generator on Rent / Hire';
        break;
      case 'repair-service':
        formServiceValue = 'Generator Repair & Service';
        break;
      case 'amc-maintenance':
        formServiceValue = 'AMC / Preventive Maintenance';
        break;
      case 'emergency-breakdown':
        formServiceValue = 'Emergency Breakdown Support';
        break;
      case 'valuation':
        formServiceValue = 'Other Requirement';
        break;
    }

    onServiceSelect(formServiceValue);
    scrollToConsultation();
  };

  return (
    <section id="services" className="w-full py-12 lg:py-16 xl:py-20 px-4 sm:px-6 lg:px-8 xl:px-10 relative overflow-hidden bg-brand-bg transition-colors duration-300">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[150px] pointer-events-none" />

      {/* Scaled container width to 1440px */}
      <div className="max-w-[1440px] mx-auto">
        <SectionHeading
          eyebrow="Core Capabilities"
          title="Complete Generator Solutions Under One Roof"
          highlightWords={['Generator', 'Solutions']}
          subtitle="From procurement and temporary hire to precision diagnostics and AMC servicing, we focus on maintaining your power continuity."
        />

        {/* Balanced 3x2 grid on desktop with staggered cascade reveals */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer(0.06)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-10"
        >
          {services.map((service, idx) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              index={idx} 
              onCtaClick={handleCtaClick} 
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
export default ServicesSection;
