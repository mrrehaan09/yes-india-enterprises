import React from 'react';
import { Phone, MessageSquare, Send } from 'lucide-react';
import { businessConfig } from '../../config/business';
import { scrollToConsultation } from '../../utils/navigation';

export const MobileBottomBar: React.FC = () => {
  const { phoneHref, whatsappUrl } = businessConfig;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-zinc-950/95 border-t border-zinc-800/80 backdrop-blur-md shadow-2xl py-3 px-4 flex items-center justify-between gap-3 safe-bottom-padding">
      {/* Phone Call Link */}
      <a 
        href={phoneHref} 
        className="flex-1 flex items-center justify-center gap-2 py-3 px-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg text-xs font-heading font-black uppercase tracking-wider transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
      >
        <Phone className="w-3.5 h-3.5 fill-current" />
        <span>Call</span>
      </a>

      {/* WhatsApp Message Link */}
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 py-3 px-2 bg-zinc-900 border border-zinc-850 hover:border-zinc-700 text-zinc-200 rounded-lg text-xs font-heading font-black uppercase tracking-wider transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
      >
        <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
        <span>WhatsApp</span>
      </a>

      {/* Scroll to Quote Form */}
      <button 
        onClick={() => scrollToConsultation()}
        className="flex-1 flex items-center justify-center gap-2 py-3 px-2 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-200 rounded-lg text-xs font-heading font-black uppercase tracking-wider transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500"
      >
        <Send className="w-3.5 h-3.5 text-amber-500" />
        <span>Quote</span>
      </button>
    </div>
  );
};
export default MobileBottomBar;
