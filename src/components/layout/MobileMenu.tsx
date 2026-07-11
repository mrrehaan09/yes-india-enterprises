import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, Mail, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { LogoMark } from '../ui/LogoMark';
import { businessConfig } from '../../config/business';
import { scrollToConsultation } from '../../utils/navigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { name: string; id: string }[];
  onNavLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  navLinks,
  onNavLinkClick
}) => {
  const { phone, phoneHref, email, emailHref } = businessConfig;

  // Prevent body scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Support Escape key to close menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-zinc-950/80 backdrop-blur-sm lg:hidden"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-xs bg-brand-card border-l border-brand-border p-6 flex flex-col justify-between shadow-2xl lg:hidden"
          >
            <div>
              {/* Header inside drawer */}
              <div className="flex items-center justify-between pb-6 border-b border-brand-border mb-6">
                <div className="flex items-center gap-2">
                  <LogoMark size={32} className="text-amber-500" />
                  <div className="flex flex-col">
                    <span className="font-heading font-black text-sm uppercase tracking-wider text-brand-text">
                      YES INDIA
                    </span>
                    <span className="text-[7px] font-mono tracking-widest text-amber-500 uppercase font-bold">
                      Enterprises
                    </span>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg text-brand-muted hover:text-brand-text hover:bg-brand-card-hover border border-brand-border focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => onNavLinkClick(e, link.id)}
                    className="text-base font-semibold text-brand-text hover:text-amber-500 py-2 border-b border-brand-border/40 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            {/* Bottom contact / info */}
            <div className="pt-6 border-t border-brand-border space-y-6">
              <Button
                variant="primary"
                fullWidth
                onClick={() => scrollToConsultation(onClose)}
                className="group"
              >
                Get Quote
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>

              <div className="space-y-3.5">
                <a
                  href={phoneHref}
                  className="flex items-center gap-3 text-xs text-brand-muted hover:text-amber-500 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 rounded"
                >
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span className="font-mono font-bold">{phone}</span>
                </a>
                <a
                  href={emailHref}
                  className="flex items-center gap-3 text-xs text-brand-muted hover:text-amber-500 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 rounded"
                >
                  <Mail className="w-4 h-4 text-amber-500" />
                  <span className="font-mono text-[11px] truncate">{email}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
export default MobileMenu;
