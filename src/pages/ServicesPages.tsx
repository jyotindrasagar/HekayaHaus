import { Link, Navigate, useLocation } from 'react-router-dom';
import { SERVICE_PAGES, pillarById, servicesForPillar, type Pillar } from '../data/services';
import { SITE } from '../data/site';
import { PROJECTS } from '../data/work';
import { VIDEOS } from '../data/videos';
import { Seo, faqSchema } from '../lib/seo';
import { PageHero } from '../components/layout/PageHero';
import { Img } from '../components/ui/Img';
import { Reveal } from '../components/ui/Reveal';
import { Room } from '../components/ui/Room';
import { ArrowIcon, Button } from '../components/ui/Buttons';
import { FAQ } from '../components/ui/FAQ';
import { VideoPlayer } from '../components/ui/VideoPlayer';
import { TowerSection } from '../components/home/TowerSection';
import { FoundationsFloor, InvitationFloor, PillarFloor } from '../components/home/Floors';

const serviceSchema = (name: string, description: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: `${SITE.url}${path}`,
  provider: { '@id': `${SITE.url}/#organization` },
  areaServed: ['United Arab Emirates', 'India', 'United States', 'GCC'],
});

/** Tower order, top to bottom. */
const TOWER_ORDER: { id: Pillar['id']; floor: string }[] = [
  { id: 'growth', floor: '07' },
  { id: 'performance', floor: '06' },
  { id: 'marketing', floor: '05' },
];

export function ServicesHubPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'What we do', path: '/allserviceshekayahaus' },
  ];
  return (
    <>
      <Seo breadcrumbs={crumbs} />
      <PageHero
        scene="INT. HAUS — ALL FLOORS — WHAT WE DO"
        floor="ALL"
        floorLabel="What we do"
        title={
          <>
            Three levels. <em>One tower.</em>
          </>
        }
        intro={
          <>
            <p className="lead">
              You shouldn’t have to explain your business to five different companies and hope everything comes together.
              Your brand, your marketing, your content and your technology should work towards the same goal.
            </p>
            <p className="muted">
              The Lens aims and focuses the whole tower. The Studios make the image. The Street puts it on the city’s
              surfaces. And everything stands on five House Rules.
            </p>
          </>
        }
        crumbs={crumbs}
      >
        <Button to="/contact-us">Tell us what your business needs</Button>
      </PageHero>

      <section className="hub-tower container" aria-label="The tower in section">
        <TowerSection />
      </section>

      {TOWER_ORDER.map((o) => (
        <PillarFloor key={o.id} pillar={pillarById(o.id)} floor={o.floor} />
      ))}

      <Room floor="04" label="Specialist rooms" heading="INT. HAUS — FLOOR 04 — SPECIALIST ROOMS">
        <h2 className="h3">Go deeper</h2>
        <ul className="room-list">
          {SERVICE_PAGES.map((s) => (
            <Reveal as="li" key={s.slug}>
              <Link to={`/${s.slug}`} data-cursor="Enter">
                <span className="h4">{s.name}</span>
                <span className="architect muted">
                  {pillarById(s.pillar).level} · {s.ticker.slice(0, 3).join(' · ')}
                </span>
                <ArrowIcon />
              </Link>
            </Reveal>
          ))}
        </ul>
      </Room>
      <InvitationFloor />
      <FoundationsFloor />
    </>
  );
}

export function PillarPage({ id }: { id: Pillar['id'] }) {
  const p = pillarById(id);
  const floor = TOWER_ORDER.find((o) => o.id === id)!.floor;
  const related = servicesForPillar(id);
  const work = PROJECTS.filter((w) => w.pillar === id).slice(0, 3);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'What we do', path: '/allserviceshekayahaus' },
    { name: `${p.level} — ${p.name}`, path: p.route },
  ];
  return (
    <>
      <Seo breadcrumbs={crumbs} jsonLd={serviceSchema(p.name, p.pageIntro.join(' '), p.route)} />
      <PageHero
        scene={p.scene}
        floor={floor}
        floorLabel={`${p.level} — arrival`}
        title={p.headline}
        intro={
          <>
            {p.pageIntro.map((t) => (
              <p key={t.slice(0, 20)} className="lead">
                {t}
              </p>
            ))}
            <p className="muted">
              {p.level}: {p.does}
            </p>
          </>
        }
        image={p.image}
        crumbs={crumbs}
        tags={p.bullets}
      >
        <Button href={SITE.calendar} external>
          Book a discovery call
        </Button>
      </PageHero>

      <PillarFloor pillar={p} floor={floor} />

      {id === 'performance' && (
        <Room floor={floor} label="Screening room" heading="INT. HAUS — THE STUDIOS — SCREENING ROOM" tone="room">
          <VideoPlayer video={VIDEOS.productionReel} label="Play reel" />
        </Room>
      )}

      {related.length > 0 && (
        <Room floor={floor} label="Specialist rooms" heading={`${p.scene} — SPECIALIST ROOMS`}>
          <ul className="room-list">
            {related.map((s) => (
              <Reveal as="li" key={s.slug}>
                <Link to={`/${s.slug}`} data-cursor="Enter">
                  <span className="h4">{s.name}</span>
                  <span className="architect muted">{s.ticker.slice(0, 3).join(' · ')}</span>
                  <ArrowIcon />
                </Link>
              </Reveal>
            ))}
          </ul>
        </Room>
      )}

      {work.length > 0 && <RelatedWork slugs={work.map((w) => w.slug)} floor={floor} />}
      <InvitationFloor />
    </>
  );
}

export function RelatedWork({ slugs, floor, title = 'Case studies' }: { slugs: string[]; floor: string; title?: string }) {
  const items = slugs.map((s) => PROJECTS.find((p) => p.slug === s)!).filter(Boolean);
  return (
    <Room floor={floor} label={title} heading="INT. HAUS — SCREENING ROOM — CASE STUDIES" tone="room">
      <div className="section-head row">
        <h2 className="h3">{title}</h2>
        <Link to="/portfolio" className="text-link">
          <span>Explore the portfolio</span>
          <ArrowIcon />
        </Link>
      </div>
      <ul className="tiles">
        {items.map((p) => (
          <Reveal as="li" key={p.slug} className="tile">
            <Link to={`/portfolio/${p.slug}`} data-cursor="View" className="tilt">
              <div className="tile-media">
                <Img name={p.cover} sizes="(min-width: 1024px) 33vw, 100vw" />
              </div>
              <h3 className="h4">{p.title}</h3>
              <p className="architect muted">{p.categories.join(' · ')}</p>
            </Link>
          </Reveal>
        ))}
      </ul>
    </Room>
  );
}

export function ServiceDetailPage() {
  const { pathname } = useLocation();
  const s = SERVICE_PAGES.find((x) => `/${x.slug}` === pathname.replace(/\/+$/, ''));
  if (!s) return <Navigate to="/allserviceshekayahaus" replace />;
  const p = pillarById(s.pillar);
  const floor = TOWER_ORDER.find((o) => o.id === s.pillar)!.floor;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: `${p.level} — ${p.name}`, path: p.route },
    { name: s.name, path: `/${s.slug}` },
  ];
  const work = PROJECTS.filter((w) => w.services.some((x) => x.to === `/${s.slug}`)).slice(0, 3);
  const scene = `INT. HAUS — ${p.level.toUpperCase()} — ${s.name.toUpperCase()}`;
  return (
    <>
      <Seo breadcrumbs={crumbs} jsonLd={[serviceSchema(s.name, s.intro, `/${s.slug}`), faqSchema(s.faqs)]} />
      <PageHero scene={scene} floor={floor} floorLabel={s.name} title={s.heroTitle} intro={<p className="lead">{s.intro}</p>} image={s.image} crumbs={crumbs} tags={s.ticker}>
        <Button href={SITE.calendar} external>
          Book a discovery call
        </Button>
        <Button to="/contact-us" variant="ghost">
          Start your project
        </Button>
      </PageHero>

      <Room floor={floor} label="What this room does" heading={`${scene} — CAPABILITIES`}>
        <div className="split">
          <h2 className="h2">{s.heading}</h2>
          <ol className="caps">
            {s.capabilities.map((c, i) => (
              <Reveal as="li" key={c.title} delay={(i % 4) * 50}>
                <span className="architect">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h4">{c.title}</h3>
                <p className="muted">{c.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Room>

      {s.slug === 'media-production-dubai' && (
        <Room floor={floor} label="Screening room" heading="INT. HAUS — THE STUDIOS — SCREENING ROOM" tone="room">
          <VideoPlayer video={VIDEOS.productionReel} label="Play reel" />
        </Room>
      )}

      <Room floor={floor} label="On the wall" heading={`${scene} — ON THE WALL`}>
        <ul className="mosaic">
          {s.gallery.map((g, i) => (
            <Reveal as="li" key={g} className={`mosaic-${i}`}>
              <Img name={g} sizes="(min-width: 1024px) 40vw, 100vw" />
            </Reveal>
          ))}
        </ul>
      </Room>

      {work.length > 0 && <RelatedWork slugs={work.map((w) => w.slug)} floor={floor} />}

      <Room floor={floor} label="Questions" heading={`${scene} — QUESTIONS`}>
        <div className="split">
          <h2 className="h3">{s.name} — questions</h2>
          <FAQ items={s.faqs} />
        </div>
      </Room>
      <InvitationFloor />
    </>
  );
}

