import type { Variants } from 'framer-motion';

// Global transitions configuration as a tuple to satisfy TypeScript Easing definitions
const transitionEase = [0.16, 1, 0.3, 1] as const;

// Reusable motion variants matching hardware-accelerated transforms
export const fadeIn = (duration = 0.5, delay = 0): Variants => ({
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration, delay, ease: transitionEase }
  }
});

export const fadeUp = (duration = 0.6, delay = 0, yOffset = 24): Variants => ({
  hidden: { opacity: 0, y: yOffset },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration, delay, ease: transitionEase }
  }
});

export const scaleIn = (duration = 0.5, delay = 0, scaleStart = 0.95): Variants => ({
  hidden: { opacity: 0, scale: scaleStart },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration, delay, ease: transitionEase }
  }
});

export const slideFromLeft = (duration = 0.6, delay = 0, xOffset = -30): Variants => ({
  hidden: { opacity: 0, x: xOffset },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration, delay, ease: transitionEase }
  }
});

export const slideFromRight = (duration = 0.6, delay = 0, xOffset = 30): Variants => ({
  hidden: { opacity: 0, x: xOffset },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration, delay, ease: transitionEase }
  }
});

export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren
    }
  }
});

export const staggerItem = (yOffset = 16): Variants => ({
  hidden: { opacity: 0, y: yOffset },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: transitionEase }
  }
});

export const headingReveal: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: transitionEase }
  }
};

export const cardReveal: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: transitionEase }
  }
};
