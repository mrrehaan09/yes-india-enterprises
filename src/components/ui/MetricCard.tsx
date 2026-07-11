import React from 'react';
import { motion } from 'framer-motion';
import { staggerItem } from '../../utils/motion';

interface MetricCardProps {
  value: string;
  label: string;
  index: number;
}

export const MetricCard: React.FC<MetricCardProps> = ({ value, label }) => {
  return (
    <motion.div
      variants={staggerItem(12)}
      whileHover={{ y: -4, borderColor: 'rgba(245, 158, 11, 0.3)' }}
      className="bg-brand-card/45 border border-brand-border rounded-xl p-4 md:p-5 transition-all duration-300 relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-12 h-12 bg-amber-500/5 rounded-bl-full pointer-events-none group-hover:bg-amber-500/15 transition-all duration-300" />
      <span className="block text-xl sm:text-2xl font-heading font-black text-amber-500 mb-1.5 tracking-tight">
        {value}
      </span>
      <span className="block text-[10px] sm:text-xs font-sans font-medium text-brand-muted uppercase tracking-wide leading-tight">
        {label}
      </span>
    </motion.div>
  );
};
export default MetricCard;
