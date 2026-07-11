import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlightWords?: string[]; // Words to highlight in Amber
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  highlightWords = [],
  subtitle,
  align = 'center'
}) => {
  const isLeft = align === 'left';

  const renderTitle = () => {
    if (highlightWords.length === 0) return title;
    
    const words = title.split(' ');
    return words.map((word, idx) => {
      // Remove trailing/leading punctuation for comparison
      const cleanWord = word.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "").toLowerCase();
      const shouldHighlight = highlightWords.some(h => h.toLowerCase() === cleanWord);
      
      return (
        <span key={idx} className={shouldHighlight ? 'text-amber-400' : 'text-brand-text'}>
          {word}{idx < words.length - 1 ? ' ' : ''}
        </span>
      );
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className={`max-w-3xl mb-8 md:mb-10 ${isLeft ? 'text-left' : 'mx-auto text-center'}`}
    >
      <div className={`flex items-center gap-2 mb-3 ${isLeft ? 'justify-start' : 'justify-center'}`}>
        <span className="w-2 h-2 bg-amber-500 rounded-full status-pulse-dot" />
        <span className="text-xs font-heading font-bold uppercase tracking-widest text-amber-500">{eyebrow}</span>
        <span className="w-8 h-[1px] bg-brand-border" />
      </div>
      
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-black tracking-tight leading-tight mb-4 text-brand-text">
        {renderTitle()}
      </h2>
      
      {subtitle && (
        <p className="text-sm sm:text-base text-brand-muted font-sans leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
export default SectionHeading;
