import { useEffect, useRef } from 'react';

// Adds `is-in` once the element scrolls into view. Content stays visible unless
// main.jsx marked the page `can-reveal` (IntersectionObserver present, motion allowed).
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains('can-reveal')) return;
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
