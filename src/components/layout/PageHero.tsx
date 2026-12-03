import type { ReactNode } from 'react';
import type { MediaName } from '../../data/media.generated';
import { RoomFrame } from '../ui/Room';
import { Breadcrumbs } from './Layout';

interface PageHeroProps {
  /** Scene heading, e.g. "INT. HAUS — THE LENS — GROWTH". */
  scene: string;
  floor: string;
  floorLabel: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Projection on the back wall of the page's room; develops into focus on arrival. */
  image?: MediaName;
  crumbs: { name: string; path: string }[];
  children?: ReactNode;
  tags?: string[];
}

/** Every inner page is a floor of the Haus: you arrive in its room, and its picture turns the right way up. */
export function PageHero({ scene, floor, floorLabel, title, intro, image, crumbs, children, tags }: PageHeroProps) {
  return (
    <header className={`page-hero ${image ? 'has-image' : ''}`} data-floor={floor} data-floor-label={floorLabel}>
      <div className="room-light" aria-hidden="true">
        <span className="room-aperture" />
        <span className="room-beam" />
      </div>
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <div className="page-hero-grid">
          <div className="page-hero-copy">
            <p className="scene">{scene}</p>
            <h1 className="h1">{title}</h1>
            {intro && <div className="page-hero-intro">{intro}</div>}
            {children && <div className="page-hero-actions">{children}</div>}
          </div>
          {image && (
            <div className="page-hero-media">
              <RoomFrame image={image} ratio="tall" flip priority sizes="(min-width: 1024px) 40vw, 100vw" heading={scene} />
            </div>
          )}
        </div>
        {tags && (
          <ul className="page-hero-tags architect" aria-label="Includes">
            {tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
