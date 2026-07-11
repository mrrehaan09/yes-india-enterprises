import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import { Button } from '../ui/Button';
import { MobileMenu } from './MobileMenu';
import { LogoMark } from '../ui/LogoMark';
import { businessConfig } from '../../config/business';
import { scrollToSection, scrollToConsultation } from '../../utils/navigation';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const { navLinks, mainCtaLabel } = businessConfig;

  // Initialize theme from localStorage or OS preference
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved as 'light' | 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Apply theme class to document element and store selection
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Scroll handler to style header when scrolled
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver to set the active nav link based on current screen scroll position
  useEffect(() => {
    const sections = ['services', 'why-choose-us', 'process', 'knowledge-center', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px', // check elements intersecting center portion of viewport
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      // If we are at the very top of the page, clear active link
      if (window.scrollY < 100) {
        setActiveSection('');
        return;
      }
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection('home', () => setIsOpen(false));
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id, () => setIsOpen(false));
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 w-full ${
          scrolled
            ? 'bg-brand-card/95 backdrop-blur-md border-b border-brand-border shadow-lg py-3'
            : 'bg-brand-bg/85 backdrop-blur-sm border-b border-brand-border/30 py-4'
        }`}
      >
        {/* Container expanded to 1440px with customized paddings */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between">
          
          {/* Brand Identity - Logo acts as home scroll */}
          <a 
            href="#home" 
            onClick={handleLogoClick} 
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-lg p-1"
            aria-label="Home page logo link"
          >
            <LogoMark size={38} className="text-amber-500 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="font-heading font-black text-lg tracking-wider text-brand-text uppercase leading-none">
                Yes India
              </span>
              <span className="text-[9px] font-mono tracking-widest text-amber-500 uppercase font-bold mt-1">
                Enterprises
              </span>
            </div>
          </a>

          {/* Desktop Nav with Smooth Moving Underline Active Indicator */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-1.5 py-1 relative ${
                    isActive 
                      ? 'text-amber-500 font-bold' 
                      : 'text-brand-muted hover:text-amber-500'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-500"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA & Theme Toggle Button */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-brand-muted hover:text-amber-500 hover:bg-brand-card-hover border border-brand-border focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors duration-200 cursor-pointer"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <Button
              variant="primary"
              onClick={() => scrollToConsultation()}
              className="group py-2.5 px-5"
            >
              {mainCtaLabel}
              <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Hamburger Mobile Toggle & Mobile Theme Toggle */}
          <div className="flex items-center gap-3 lg:hidden">
            {/* Mobile Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-brand-muted hover:text-amber-500 hover:bg-brand-card-hover border border-brand-border focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors duration-200 cursor-pointer"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-brand-muted hover:text-brand-text hover:bg-brand-card-hover border border-transparent hover:border-brand-border focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
              aria-expanded={isOpen}
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile drawer */}
      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        navLinks={navLinks}
        onNavLinkClick={handleLinkClick}
      />
    </>
  );
};
export default Navbar;
