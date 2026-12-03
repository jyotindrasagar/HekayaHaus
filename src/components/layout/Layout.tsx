import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { SmoothScroll, scrollToTarget } from './SmoothScroll';
import { Elevator } from './Elevator';
import { InteractionFX } from './InteractionFX';

/** Scroll restoration + hash links + a short curtain wipe between routes. */
function RouteEffects() {
  const { pathname, hash } = useLocation();
  const [curtain, setCurtain] = useState(0);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
    } else {
      setCurtain((c) => c + 1);
    }
    if (hash) {
      const t = setTimeout(() => scrollToTarget(hash), 120);
      return () => clearTimeout(t);
    }
    scrollToTarget(0, true);
    const main = document.getElementById('main');
    main?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return curtain ? <div key={curtain} className="route-curtain" aria-hidden="true" /> : null;
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((b, i) => (
          <li key={b.path}>
            {i < items.length - 1 ? <Link to={b.path}>{b.name}</Link> : <span aria-current="page">{b.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />
      <RouteEffects />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="page-loading" aria-busy="true" />}>{children}</Suspense>
      </main>
      <SiteFooter />
      <Elevator />
      <InteractionFX />
    </>
  );
}
