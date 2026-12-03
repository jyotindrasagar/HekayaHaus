import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { MediaName } from '../../data/media.generated';
import { Img } from './Img';

/**
 * A floor of the Haus. Every page section is one room seen in cross-section: a ceiling slab, an aperture of
 * Sunlight in the left wall (the street side) with its beam, and the scene heading in Architect type.
 * `data-floor` feeds the elevator indicator.
 */
export function Room({
  floor,
  label,
  heading,
  id,
  tone = 'ink',
  className = '',
  children,
  aperture = true,
}: {
  floor: string;
  label: string;
  heading: string;
  id?: string;
  tone?: 'ink' | 'room' | 'light';
  className?: string;
  children: ReactNode;
  aperture?: boolean;
}) {
  return (
    <section
      id={id}
      className={`room room-${tone} ${tone === 'light' ? 'light' : ''} ${className}`}
      data-floor={floor}
      data-floor-label={label}
      aria-label={label}
    >
      {aperture && tone !== 'light' && (
        <div className="room-light" aria-hidden="true">
          <span className="room-aperture" />
          <span className="room-beam" />
        </div>
      )}
      <div className="container room-inner">
        <p className="scene room-scene">{heading}</p>
        {children}
      </div>
    </section>
  );
}

/** Develops the projection when the frame is well into view: it holds soft and dim, then pulls into focus. */
function useDevelop<T extends HTMLElement>(enabled = true, holdMs = 350) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<FrameState>(enabled ? 'soft' : 'sharp');
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let t = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          t = window.setTimeout(() => setState('sharp'), holdMs);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, [enabled, holdMs]);
  return [ref, state] as const;
}

export type FrameState = 'soft' | 'sharp';

interface FrameProps {
  /** Scene heading on the datum (2px Plaster rule at 82% of the frame height). */
  heading?: string;
  image?: MediaName;
  /** Words written in light on the back wall instead of / over an image. */
  words?: ReactNode;
  /** Develop (blur + fade into focus) when the frame enters view. Static covers stay sharp. */
  flip?: boolean;
  /** A human trace in the foreground. */
  trace?: boolean;
  ratio?: 'wide' | 'tall' | 'square' | 'cinema';
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Overrides the internal state (hero sequence). */
  forceState?: FrameState;
}

/** The room as a picture: slabs, aperture, beam, the back wall carrying the projection, and the datum. */
export function RoomFrame({ heading, image, words, flip = false, trace = false, ratio = 'wide', sizes = '(min-width: 1024px) 60vw, 100vw', priority, className = '', forceState }: FrameProps) {
  const [ref, state] = useDevelop<HTMLDivElement>(flip && !forceState);
  const s = forceState ?? state;
  return (
    <div ref={ref} className={`frame frame-${ratio} ${className}`} data-state={s}>
      <span className="frame-slab frame-slab-top" aria-hidden="true" />
      <span className="frame-aperture" aria-hidden="true" />
      <span className="frame-beam" aria-hidden="true" />
      <div className="frame-wall">
        <div className={`frame-projection ${flip || forceState ? 'is-developing' : ''}`}>
          {image && <Img name={image} sizes={sizes} priority={priority} />}
          {words && <div className="frame-words">{words}</div>}
        </div>
      </div>
      {trace && (
        <svg className="frame-trace" viewBox="0 0 200 160" aria-hidden="true">
          <path d="M60 160c0-34 10-52 30-60-12-8-18-20-18-36 0-26 18-44 42-44s42 18 42 44c0 16-6 28-18 36 20 8 30 26 30 60z" />
        </svg>
      )}
      <span className="frame-slab frame-slab-bottom" aria-hidden="true" />
      {heading && (
        <div className="frame-datum">
          <span className="scene">{heading}</span>
        </div>
      )}
    </div>
  );
}
