import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToTarget } from './SmoothScroll';

interface Stop {
  el: HTMLElement;
  floor: string;
  label: string;
}

/** One stop per floor: consecutive rooms on the same floor share a stop (the display still names each room). */
function toStops(els: HTMLElement[]) {
  const stops: Stop[] = [];
  const stopOf: number[] = [];
  els.forEach((el) => {
    const floor = el.dataset.floor ?? '';
    if (stops[stops.length - 1]?.floor !== floor) stops.push({ el, floor, label: el.dataset.floorLabel ?? '' });
    stopOf.push(stops.length - 1);
  });
  return { stops, stopOf };
}

/**
 * The elevator: reads every `[data-floor]` room on the page and shows which floor of the Haus you are on as you
 * descend. Desktop: a shaft with stops (click to travel). Phones: a compact floor display.
 */
export function Elevator() {
  const { pathname } = useLocation();
  const [stops, setStops] = useState<Stop[]>([]);
  const [current, setCurrent] = useState(0);
  const [room, setRoom] = useState<{ floor: string; label: string } | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let io: IntersectionObserver | null = null;
    let raf = 0;
    // Wait for lazy pages to render their rooms.
    const collect = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('main [data-floor]'));
      const { stops: next, stopOf } = toStops(els);
      setStops(next);
      io?.disconnect();
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target as HTMLElement;
            setCurrent(stopOf[els.indexOf(el)] ?? 0);
            setRoom({ floor: el.dataset.floor ?? '', label: el.dataset.floorLabel ?? '' });
          });
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      els.forEach((el) => io!.observe(el));
    };
    const t = window.setTimeout(collect, 400);
    const mo = new MutationObserver(() => {
      clearTimeout(raf);
      raf = window.setTimeout(collect, 250);
    });
    const main = document.getElementById('main');
    if (main) mo.observe(main, { childList: true, subtree: false });
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      clearTimeout(t);
      clearTimeout(raf);
      mo.disconnect();
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  useEffect(() => setRoom(null), [pathname]);

  if (stops.length < 2) return null;
  const cur = room ?? stops[Math.max(0, current)];

  return (
    <nav className="elevator" aria-label="Floors of this page">
      <div className="elevator-display architect" aria-live="polite">
        <span className="elevator-floor">{cur.floor}</span>
        <span className="elevator-label">{cur.label}</span>
      </div>
      <div className="elevator-shaft" aria-hidden="true">
        <span className="elevator-car" style={{ top: `${progress * 100}%` }} />
      </div>
      <ol className="elevator-stops">
        {stops.map((s, i) => (
          <li key={`${s.floor}-${i}`}>
            <button
              type="button"
              className={i === current ? 'is-current' : ''}
              aria-current={i === current ? 'location' : undefined}
              onClick={() => scrollToTarget(s.el)}
            >
              <span className="architect">{s.floor}</span>
              <span className="elevator-stop-label">{s.label}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
