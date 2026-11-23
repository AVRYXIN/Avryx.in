'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';

// Inertia-style smooth scrolling + smooth in-page anchor jumps.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, autoRaf: true });

    const onClick = e => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute('href');
      let target = 0;
      if (hash !== '#') {
        target = document.querySelector(hash);
        if (!target) return;
      }
      e.preventDefault();
      lenis.scrollTo(target, { offset: hash === '#' ? 0 : -90, duration: 1.3 });
      history.replaceState(null, '', hash === '#' ? window.location.pathname : hash);
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      lenis.destroy();
    };
  }, []);

  return null;
}
