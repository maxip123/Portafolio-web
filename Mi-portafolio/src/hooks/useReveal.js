import { useEffect } from 'react';

/* Marca con data-in="true" cada elemento [data-reveal] cuando entra en pantalla, una sola vez.
   El CSS solo oculta el estado inicial si <html> tiene la clase has-reveal, así que sin JS
   o con movimiento reducido todo se ve quieto desde el principio. */
export default function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    const root = document.documentElement;
    root.classList.add('has-reveal');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.in = 'true';
        observer.unobserve(entry.target);
      }),
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      root.classList.remove('has-reveal');
    };
  }, []);
}
