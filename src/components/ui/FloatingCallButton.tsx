import React from 'react';
import { Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export const FloatingCallButton: React.FC = () => {
  return (
    <motion.a
      href="tel:+919911091829"
      aria-label="Call YES INDIA ENTERPRISES"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-full shadow-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-zinc-950"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <span className="absolute inset-0 rounded-full bg-amber-500/30 animate-ping pointer-events-none" />
      <Phone className="w-6 h-6 fill-current" />
    </motion.a>
  );
};
