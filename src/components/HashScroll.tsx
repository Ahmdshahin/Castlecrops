'use client';
import { useEffect } from 'react';

export default function HashScroll() {
  useEffect(() => {
    const scrollToHash = () => {
      const id = decodeURIComponent(window.location.hash.replace('#', ''));
      if (!id) return;
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    };
    scrollToHash();
    const timers = [100, 400, 1000, 2000].map((ms) => window.setTimeout(scrollToHash, ms));
    window.addEventListener('hashchange', scrollToHash);
    return () => { timers.forEach((t) => window.clearTimeout(t)); window.removeEventListener('hashchange', scrollToHash); };
  }, []);
  return null;
}
