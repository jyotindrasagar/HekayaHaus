import { Link } from 'react-router-dom';
import type { MediaName } from '../../data/media.generated';
import { Img } from '../ui/Img';

/** The tower drawn in section: every room cut open and lit, its level named. Covers stay upright. */
const LEVELS: { id: string; name: string; pillar: string; to: string; rooms: MediaName[] }[] = [
  { id: 'lens', name: 'The Lens', pillar: 'Growth', to: '/what-we-do/growth', rooms: ['web-editorial', 'tech-isometric-1', 'web-landing'] },
  { id: 'studios', name: 'The Studios', pillar: 'Performance', to: '/what-we-do/performance', rooms: ['auto-cockpit', 'film-set-clapper', 'portrait-lightbulb'] },
  { id: 'street', name: 'The Street', pillar: 'Marketing', to: '/what-we-do/marketing', rooms: ['brand-kofo', 'social-campaign', 'poster-f1-verstappen'] },
];

export function TowerSection({ interactive = true, compact = false }: { interactive?: boolean; compact?: boolean }) {
  return (
    <div className={`tower-section ${compact ? 'is-compact' : ''}`}>
      <div className="ts-mast" aria-hidden="true" />
      {LEVELS.map((lvl) => {
        const body = (
          <>
            <span className="ts-label scene">
              {lvl.name} · {lvl.pillar}
            </span>
            <span className="ts-rooms">
              {lvl.rooms.map((r) => (
                <span className="ts-room" key={r}>
                  <span className="ts-ap" aria-hidden="true" />
                  <Img name={r} sizes="200px" decorative />
                </span>
              ))}
            </span>
          </>
        );
        return interactive ? (
          <Link key={lvl.id} to={lvl.to} className="ts-level" data-cursor="Enter">
            {body}
          </Link>
        ) : (
          <div key={lvl.id} className="ts-level">
            {body}
          </div>
        );
      })}
      <div className="ts-level ts-foundation">
        <span className="ts-label scene">Foundations · The five House Rules</span>
      </div>
    </div>
  );
}
