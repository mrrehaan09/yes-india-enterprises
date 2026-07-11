import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Clock, ShieldCheck, Zap, Layers, FileText, ClipboardCheck, ArrowUpRight } from 'lucide-react';
import type { Service } from '../../types';
import { staggerItem } from '../../utils/motion';

interface ServiceCardProps {
  service: Service;
  index: number;
  onCtaClick: (serviceId: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onCtaClick }) => {
  // Map icons based on service ID
  const getIcon = (id: string) => {
    switch (id) {
      case 'sale-purchase':
        return <Layers className="w-6 h-6 text-amber-500" />;
      case 'rental-hire':
        return <Clock className="w-6 h-6 text-amber-500" />;
      case 'repair-service':
        return <Wrench className="w-6 h-6 text-amber-500" />;
      case 'amc-maintenance':
        return <ShieldCheck className="w-6 h-6 text-amber-500" />;
      case 'emergency-breakdown':
        return <Zap className="w-6 h-6 text-amber-500" />;
      case 'procurement':
        return <FileText className="w-6 h-6 text-amber-500" />;
      case 'valuation':
        return <ClipboardCheck className="w-6 h-6 text-amber-500" />;
      default:
        return <Wrench className="w-6 h-6 text-amber-500" />;
    }
  };

  return (
    <motion.div
      variants={staggerItem(20)}
      whileHover={{ 
        y: -6, 
        borderColor: 'rgba(245, 158, 11, 0.4)',
        boxShadow: '0 12px 30px -10px rgba(245, 158, 11, 0.08)'
      }}
      className="bg-brand-card border border-brand-border rounded-xl p-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group shadow-lg"
    >
      {/* Subtle Ambient Amber Card Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/0 via-transparent to-amber-500/0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />

      <div>
        {/* Card Header: Icon and Number */}
        <div className="flex items-center justify-between mb-6">
          <div className="relative w-12 h-12 flex items-center justify-center">
            {/* Outer technical brackets that rotate on card hover */}
            <div className="absolute inset-0 border border-brand-border rounded-lg group-hover:border-amber-500/50 group-hover:rotate-45 group-hover:bg-amber-500/5 transition-all duration-300 pointer-events-none" />
            {/* Inner circular icon frame */}
            <div className="w-8.5 h-8.5 bg-brand-bg rounded-full flex items-center justify-center relative z-10">
              {getIcon(service.id)}
            </div>
          </div>
          <span className="text-sm font-mono font-bold text-brand-muted/70 group-hover:text-amber-500/70 transition-colors">
            {service.number}
          </span>
        </div>

        {/* Card Info */}
        <h3 className="text-base sm:text-lg font-sans font-bold text-brand-text uppercase tracking-wide mb-3 leading-tight">
          {service.title}
        </h3>
        
        <p className="text-xs sm:text-sm text-brand-muted font-sans leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Feature Bullets */}
        <ul className="space-y-2 mb-8 border-t border-brand-border/40 pt-4">
          {service.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs text-brand-muted font-sans leading-relaxed">
              <span className="w-1.5 h-1.5 bg-amber-500/50 rounded-full mt-1.5 shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Card Action Link */}
      <button
        onClick={() => onCtaClick(service.id)}
        className="flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-amber-500 hover:text-amber-400 transition-colors mt-auto text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500 rounded"
      >
        <span>{service.ctaText}</span>
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
      </button>

    </motion.div>
  );
};
export default ServiceCard;
