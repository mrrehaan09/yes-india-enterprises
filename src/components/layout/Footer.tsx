import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { LogoMark } from '../ui/LogoMark';
import { businessConfig } from '../../config/business';
import { scrollToSection } from '../../utils/navigation';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { phone, phoneHref, email, emailHref, companyName } = businessConfig;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    scrollToSection(targetId);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection('home');
  };

  return (
    <footer className="bg-brand-card border-t border-brand-border pt-12 pb-24 lg:pb-8 px-4 sm:px-6 lg:px-8 xl:px-10 transition-colors duration-300">
      {/* Container scaled up to 1440px */}
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          
          {/* Column 1: Brand details */}
          <div className="space-y-4">
            <a 
              href="#home" 
              onClick={handleLogoClick}
              className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-lg p-1 w-max"
              aria-label="Footer logo scroll to top link"
            >
              <LogoMark size={36} className="text-amber-500 transition-transform duration-300 group-hover:scale-105" />
              <div className="flex flex-col">
                <span className="font-heading font-black text-lg tracking-wider text-brand-text uppercase leading-none">
                  Yes India
                </span>
                <span className="text-[9px] font-mono tracking-widest text-amber-500 uppercase font-bold mt-1">
                  Enterprises
                </span>
              </div>
            </a>
            <p className="text-sm text-brand-muted leading-relaxed max-w-xs font-sans">
              Delhi NCR generator support provider. Assisting industrial setups, events, and commercial sites with rentals, purchase assessments, and diagnostic repairs.
            </p>
            <div className="flex items-center gap-2 text-xs text-brand-muted">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>Delhi NCR Coverage Network</span>
            </div>
          </div>

          {/* Column 2: Consolidated services links */}
          <div>
            <h3 className="font-heading font-black text-xs uppercase tracking-widest text-brand-text mb-4">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, 'services')} className="text-brand-muted hover:text-amber-500 transition-colors font-sans focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1">
                  Generator Sale & Purchase
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, 'services')} className="text-brand-muted hover:text-amber-500 transition-colors font-sans focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1">
                  Generator Rent & Hire
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, 'services')} className="text-brand-muted hover:text-amber-500 transition-colors font-sans focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1">
                  Precision Repair & Service
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, 'services')} className="text-brand-muted hover:text-amber-500 transition-colors font-sans focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1">
                  Generator AMC Support
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Routes */}
          <div>
            <h3 className="font-heading font-black text-xs uppercase tracking-widest text-brand-text mb-4">
              Quick Routes
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, 'services')} className="text-brand-muted hover:text-amber-500 transition-colors font-sans focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#why-choose-us" onClick={(e) => handleLinkClick(e, 'why-choose-us')} className="text-brand-muted hover:text-amber-500 transition-colors font-sans focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#process" onClick={(e) => handleLinkClick(e, 'process')} className="text-brand-muted hover:text-amber-500 transition-colors font-sans focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1">
                  Work Flow Process
                </a>
              </li>
              <li>
                <a href="#knowledge-center" onClick={(e) => handleLinkClick(e, 'knowledge-center')} className="text-brand-muted hover:text-amber-500 transition-colors font-sans focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1">
                  Knowledge Center
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="text-brand-muted hover:text-amber-500 transition-colors font-sans focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1">
                  Get Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact details */}
          <div className="space-y-4">
            <h3 className="font-heading font-black text-xs uppercase tracking-widest text-brand-text mb-4">
              Direct Contact
            </h3>
            <div className="space-y-3.5">
              <a 
                href={phoneHref} 
                className="flex items-center gap-3 group text-brand-muted hover:text-amber-500 transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 rounded p-1 w-max"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-bg border border-brand-border flex items-center justify-center group-hover:border-amber-500/30">
                  <Phone className="w-4 h-4 text-amber-500" />
                </div>
                <span className="font-mono font-bold">{phone}</span>
              </a>
              <a 
                href={emailHref} 
                className="flex items-center gap-3 group text-brand-muted hover:text-amber-500 transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 rounded p-1 w-max"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-bg border border-brand-border flex items-center justify-center group-hover:border-amber-500/30">
                  <Mail className="w-4 h-4 text-amber-500" />
                </div>
                <span className="font-mono break-all text-xs">{email}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="border-t border-brand-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-muted text-center md:text-left font-sans">
            &copy; {currentYear} {companyName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-[10px] font-mono tracking-widest text-brand-muted uppercase">
            <span>Delhi NCR Coverage Network</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 status-pulse-dot" />
          </div>
        </div>

      </div>
    </footer>
  );
};
export default Footer;
