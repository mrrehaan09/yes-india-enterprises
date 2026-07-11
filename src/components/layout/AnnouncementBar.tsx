import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { businessConfig } from '../../config/business';

export const AnnouncementBar: React.FC = () => {
  const { phone, phoneHref, email, emailHref, ncrGridStatusLabel } = businessConfig;

  return (
    <div className="w-full bg-brand-card border-b border-brand-border text-xs text-brand-muted py-2.5 px-4 sm:px-6 lg:px-8 xl:px-10 transition-colors duration-300">
      <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-0">
        
        {/* Contact Links */}
        <div className="flex items-center gap-6">
          <a 
            href={phoneHref} 
            className="flex items-center gap-2 hover:text-amber-500 transition-colors duration-200"
          >
            <Phone className="w-3.5 h-3.5 text-amber-500" />
            <span className="font-mono">{phone}</span>
          </a>
          <a 
            href={emailHref} 
            className="flex items-center gap-2 hover:text-amber-500 transition-colors duration-200"
          >
            <Mail className="w-3.5 h-3.5 text-amber-500" />
            <span className="font-mono">{email}</span>
          </a>
        </div>

        {/* Operational Status */}
        <div className="flex items-center gap-2 px-3 py-1 bg-brand-bg/60 rounded-full border border-brand-border/80">
          <MapPin className="w-3 h-3 text-amber-500" />
          <span className="text-[10px] font-sans tracking-wide text-brand-text">
            {ncrGridStatusLabel}
          </span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
        </div>

      </div>
    </div>
  );
};
export default AnnouncementBar;
