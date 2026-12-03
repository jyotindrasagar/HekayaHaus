import { useEffect, useMemo, useRef, useState } from 'react';
import { SITE } from '../../data/site';
import { RoomFrame } from '../ui/Room';
import { Wordmark } from '../layout/SiteHeader';
import { InteractiveCanvas } from '../three/InteractiveCanvas';
import type { TowerState } from '../three/TowerScene';
import { getCapabilities } from '../../lib/quality';
import { scrollToTarget } from '../layout/SmoothScroll';
import { TowerSection } from './TowerSection';

const loadTower = () => import('../three/TowerScene');

/** Deterministic SVG skyline + tower: the no-WebGL / low-power version of the opening film. */
function SkylineSVG() {
  const blocks = useMemo(() => {
    let seed = 11;
    const r = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    return Array.from({ length: 46 }, (_, i) => {
      let x = (i / 46) * 1600 + r() * 30;
      if (x > 700 && x < 900) x += x < 800 ? -110 : 110;
      const h = 60 + Math.pow(r(), 2) * 300;
      return { x, w: 22 + r() * 46, h };
    });
  }, []);
  return (
    <svg className="th-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="sunGlow" cx="0.24" cy="0.7" r="0.55">
          <stop offset="0" stopColor="#e9c88f" stopOpacity="0.55" />
          <stop offset="0.35" stopColor="#e9c88f" stopOpacity="0.14" />
          <stop offset="1" stopColor="#e9c88f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="#0e1013" />
      <rect width="1600" height="900" fill="url(#sunGlow)" />
      <g className="th-svg-city">
        {blocks.map((b, i) => (
          <rect key={i} x={b.x} y={900 - b.h} width={b.w} height={b.h} fill={i % 3 ? '#17191d' : '#1d2024'} />
        ))}
        <g className="th-svg-tower">
          <rect x="760" y="240" width="80" height="660" fill="#121418" />
          {Array.from({ length: 14 }, (_, i) => (
            <g key={i}>
              <rect x="756" y={240 + i * 47} width="88" height="2" fill="#2a2c31" />
              <circle cx="772" cy={262 + i * 47} r="2.2" fill="#e9c88f" />
              <circle cx="772" cy={262 + i * 47} r="9" fill="#e9c88f" opacity="0.18" />
            </g>
          ))}
          <rect x="798" y="200" width="3" height="40" fill="#121418" />
        </g>
      </g>
    </svg>
  );
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const band = (p: number, a: number, b: number, c: number, d: number) => Math.min(clamp01((p - a) / (b - a)), 1 - clamp01((p - c) / (d - c)));

/**
 * R1 · The Tower — the homepage opening film, built live in the browser.
 * Autoplay beats (time): wordmark on Ink → the skyline rises. Scroll beats: push to one aperture → bloom → inside the
 * room, the city upside down ("BEYOND SEEN.") → the flip ("Into felt.") → pull back to the tower in section → settle.
 */
export function TowerHero() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const state = useRef<TowerState>({ p: 0, t: 0, mx: 0, my: 0 });
  const [flipped, setFlipped] = useState(false);
  const [isStatic] = useState(() => getCapabilities().reducedMotion);

  useEffect(() => {
    if (isStatic) return;
    const tr = track.current;
    const st = stage.current;
    if (!tr || !st) return;
    const s = state.current;
    const t0 = performance.now();
    let target = 0;
    let raf = 0;
    let lastFlip = false;
    let tmx = 0, tmy = 0;

    const measure = () => {
      const r = tr.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      target = span > 0 ? clamp01(-r.top / span) : 0;
    };
    const tick = () => {
      s.t = (performance.now() - t0) / 1000;
      s.p += (target - s.p) * 0.12;
      if (Math.abs(target - s.p) < 0.0004) s.p = target;
      s.mx += (tmx - s.mx) * 0.06;
      s.my += (tmy - s.my) * 0.06;
      const p = s.p;
      const t = s.t;
      // Beat 1: wordmark (0–1.5 s), fades as the city rises or as soon as the visitor scrolls.
      const word = Math.min(clamp01(t / 1.1), 1 - clamp01((t - 2.2) / 0.9)) * (1 - clamp01(p / 0.04));
      st.style.setProperty('--o-word', word.toFixed(3));
      st.style.setProperty('--o-ext', (clamp01((t - 1.8) / 0.8) * (1 - clamp01((p - 0.18) / 0.1))).toFixed(3));
      st.style.setProperty('--o-city', (1 - clamp01((p - 0.33) / 0.05)).toFixed(3));
      st.style.setProperty('--o-bloom', band(p, 0.24, 0.33, 0.36, 0.44).toFixed(3));
      st.style.setProperty('--o-room', band(p, 0.34, 0.4, 0.74, 0.82).toFixed(3));
      st.style.setProperty('--room-scale', (1 - 0.35 * clamp01((p - 0.72) / 0.12)).toFixed(4));
      st.style.setProperty('--o-section', clamp01((p - 0.76) / 0.08).toFixed(3));
      st.style.setProperty('--section-scale', (1.25 - 0.25 * clamp01((p - 0.76) / 0.12)).toFixed(4));
      st.style.setProperty('--o-settle', clamp01((p - 0.88) / 0.06).toFixed(3));
      st.style.setProperty('--o-cue', (clamp01((t - 2.8) / 0.6) * (1 - clamp01(p / 0.06))).toFixed(3));
      // Beat 5: the flip — a timed 900 ms turn, triggered at the midpoint of the room beat.
      const f = p >= 0.53;
      if (f !== lastFlip) {
        lastFlip = f;
        setFlipped(f);
      }
      st.dataset.phase = p < 0.34 ? 'city' : p < 0.78 ? 'room' : 'section';
      if (p < 0.4 || t < 3.2) s.invalidate?.();
      const settling = Math.abs(target - s.p) > 0.0004 || t < 3.4 || Math.abs(tmx - s.mx) > 0.002;
      raf = settling ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      measure();
      kick();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tmx = (e.clientX / window.innerWidth) * 2 - 1;
      tmy = (e.clientY / window.innerHeight) * 2 - 1;
      kick();
    };
    measure();
    kick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [isStatic]);

  const skip = () => {
    const next = track.current?.nextElementSibling as HTMLElement | null;
    if (next) scrollToTarget(next);
  };

  return (
    <section className={`tower-hero ${isStatic ? 'is-static' : ''}`} aria-labelledby="hero-h1" data-floor="EXT" data-floor-label="Dubai — golden hour">
      <h1 id="hero-h1" className="sr-only">
        HekayaHaus — Beyond seen. Into felt. A house of creative stories in Dubai: film, campaigns, brand and growth.
      </h1>
      <div className="th-track" ref={track}>
        <div className="th-stage" ref={stage}>
          <div className="th-city">
            <InteractiveCanvas load={loadTower} eager className="th-canvas" sceneProps={{ state }} fallback={<SkylineSVG />} />
            <div className="th-vignette" aria-hidden="true" />
          </div>

          <div className="th-wordmark" aria-hidden="true">
            <Wordmark size="xl" />
          </div>
          <p className="th-ext scene" aria-hidden="true">EXT. Dubai — golden hour</p>
          <div className="th-bloom" aria-hidden="true" />

          <div className="th-room" aria-hidden="true">
            <RoomFrame
              image="auto-mercedes-dubai-2"
              ratio="cinema"
              sizes="100vw"
              trace
              heading="INT. HAUS — FLOOR 09 — THE ROOM"
              forceState={isStatic || flipped ? 'upright' : 'inverted'}
            />
            <p className="th-words">
              <span className={`th-seen projected ${flipped || isStatic ? 'is-gone' : ''}`}>BEYOND SEEN.</span>
              <span className={`th-felt projected ${flipped || isStatic ? 'is-on' : ''}`}>Into felt.</span>
            </p>
          </div>

          <div className="th-section">
            <TowerSection />
            <p className="scene th-section-label" aria-hidden="true">The Lens · The Studios · The Street</p>
          </div>

          <div className="th-settle">
            <p className="h2 narrator">
              Every image starts <em>upside down.</em>
            </p>
            <p className="lead muted">{SITE.explainer}</p>
          </div>

          <button type="button" className="th-cue scene" onClick={skip}>
            <span>Scroll to enter the Haus</span>
            <span className="th-cue-line" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
