import { createElement, useEffect, useRef, type ElementType, type ReactNode } from 'react';

// One shared IntersectionObserver for every reveal, plus a scroll-position fallback so elements skipped by fast
// scrolling or anchor jumps are never left hidden. Content is visible without JavaScript.
let io: IntersectionObserver | null = null;
const pending = new Set<Element>();
let scheduled = false;

function reveal(el: Element) {
  el.classList.add('in');
  pending.delete(el);
  io?.unobserve(el);
}
function sweep() {
  scheduled = false;
  const limit = window.innerHeight * 0.96;
  pending.forEach((el) => el.getBoundingClientRect().top < limit && reveal(el));
}
function schedule() {
  if (!scheduled && pending.size) {
    scheduled = true;
    requestAnimationFrame(sweep);
  }
}
export function observeOnce(el: Element) {
  if (typeof window === 'undefined') return () => {};
  if (!('IntersectionObserver' in window)) {
    el.classList.add('in');
    return () => {};
  }
  if (!io) {
    io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && reveal(e.target)), {
      rootMargin: '0px 0px -8% 0px',
    });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
  }
  pending.add(el);
  io.observe(el);
  schedule();
  return () => {
    pending.delete(el);
    io?.unobserve(el);
  };
}

interface RevealProps {
  as?: ElementType;
  className?: string;
  children?: ReactNode;
  delay?: number;
  id?: string;
}

export function Reveal({ as = 'div', className = '', children, delay = 0, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => (ref.current ? observeOnce(ref.current) : undefined), []);
  return createElement(as, { ref, id, className: `rv ${className}`, style: delay ? { '--d': `${delay}ms` } : undefined }, children);
}
