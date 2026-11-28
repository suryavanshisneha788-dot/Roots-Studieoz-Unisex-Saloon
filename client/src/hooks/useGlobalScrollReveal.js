import { useEffect } from 'react';

/**
 * ROOTS STUDIOS – GLOBAL LUXURY SCROLL REVEAL OBSERVER
 * High-performance IntersectionObserver hook.
 * Triggers:
 * - Fade-Up (.reveal-fade-up) for section headings, subtitles, and text
 * - Slide-In-Left (.reveal-slide-left) for images, showcases, and banners
 * - Zoom-In (.reveal-zoom-in) for service cards, gallery images, and tabs
 * 
 * Hardware-accelerated, zero-layout-shift, and respects reduced motion.
 */
export const useGlobalScrollReveal = () => {
  useEffect(() => {
    // Respect user's reduced-motion preference
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const targetSelectors = [
      '.reveal-fade-up',
      '.reveal-slide-left',
      '.reveal-zoom-in',
      '.cinematic-reveal',
      '.cinematic-card-stagger',
      '.cinematic-gallery-card',
    ].join(', ');

    if (prefersReducedMotion || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      document.querySelectorAll(targetSelectors).forEach((el) => {
        el.classList.add('is-revealed');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    const observeUnrevealed = () => {
      const elements = document.querySelectorAll(
        `${targetSelectors
          .split(', ')
          .map((sel) => `${sel}:not(.is-revealed)`)
          .join(', ')}`
      );
      elements.forEach((el) => observer.observe(el));
    };

    // Initial observe pass
    observeUnrevealed();

    // Re-observe when interactive tabs or content change dynamically
    const mutationObserver = new MutationObserver(() => {
      observeUnrevealed();
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
};
