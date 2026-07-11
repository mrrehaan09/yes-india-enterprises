/**
 * Centralized navigation helpers for smooth scrolling, sticky offset adjustments,
 * and element focusing across desktop and mobile menus.
 */

export const scrollToSection = (id: string, closeDrawer?: () => void) => {
  if (closeDrawer) {
    closeDrawer();
  }

  // Scroll to top for 'home' selection
  if (id === 'home') {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    // Clean hash values from the browser address bar without reloading
    if (window.history.pushState) {
      window.history.pushState('', document.title, window.location.pathname + window.location.search);
    }
    return;
  }

  const element = document.getElementById(id);
  if (element) {
    const offset = 80; // height of the sticky header navbar
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

export const scrollToConsultation = (closeDrawer?: () => void) => {
  if (closeDrawer) {
    closeDrawer();
  }

  const element = document.getElementById('quote-form');
  if (element) {
    const offset = 80;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });

    // Autofocus the Name input field inside QuoteForm after transit scroll begins
    setTimeout(() => {
      const nameInput = document.getElementById('name');
      if (nameInput) {
        nameInput.focus();
      }
    }, 600);
  }
};
