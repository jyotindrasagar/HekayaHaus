import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CASE_CATEGORIES, PROJECTS, type CaseCategory } from '../data/work';
import { pillarById } from '../data/services';
import { SITE } from '../data/site';
import { Seo } from '../lib/seo';
import { PageHero } from '../components/layout/PageHero';
import { Img } from '../components/ui/Img';
import { Reveal } from '../components/ui/Reveal';
import { Room, RoomFrame } from '../components/ui/Room';
import { ArrowIcon, Button } from '../components/ui/Buttons';
import { VideoPlayer } from '../components/ui/VideoPlayer';
import { InvitationFloor } from '../components/home/Floors';
import NotFoundPage from './NotFoundPage';

export function WorkIndexPage() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('category');
  const filter = (CASE_CATEGORIES as readonly string[]).includes(raw ?? '') ? (raw as CaseCategory) : null;
  const list = filter ? PROJECTS.filter((p) => p.categories.includes(filter)) : PROJECTS;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
  ];
  return (
    <>
      <Seo breadcrumbs={crumbs} />
      <PageHero
        scene="INT. HAUS — FLOOR 04 — THE WORK"
        floor="04"
        floorLabel="The work"
        title={
          <>
            Ideas are easy to talk about. <em>This is what happens when they become real.</em>
          </>
        }
        intro={
          <>
            <p className="lead">
              Every project has a story behind it: a challenge to solve, an ambition to pursue, a moment worth creating.
              Different briefs, different worlds, one commitment to making the work count.
            </p>
            <p className="work-metric">
              <span className="narrator">180M+</span>
              <span className="architect">views overall for clients</span>
            </p>
          </>
        }
        crumbs={crumbs}
      >
        <Button to="/contact-us">Discuss a project</Button>
      </PageHero>
      <Room floor="04" label="Case studies" heading="INT. HAUS — FLOOR 04 — CASE STUDIES" tone="room">
        <div className="filters" role="group" aria-label="Filter case studies by category">
          <button type="button" aria-pressed={!filter} onClick={() => setParams({}, { replace: true })}>
            All
          </button>
          {CASE_CATEGORIES.map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setParams({ category: c }, { replace: true })}>
              {c}
            </button>
          ))}
        </div>
        {list.length ? (
          <ul className="tiles tiles-wide" key={filter ?? 'all'}>
            {list.map((p) => (
              <li key={p.slug} className="tile">
                <Link to={`/portfolio/${p.slug}`} data-cursor="View" className="tilt">
                  <div className="tile-media">
                    <Img name={p.cover} sizes="(min-width: 1024px) 45vw, 100vw" />
                  </div>
                  <h2 className="h4">{p.title}</h2>
                  <p className="architect muted">{p.categories.join(' · ')}</p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">Case studies for this category are being prepared.</p>
        )}
        <div className="more-on">
          <p className="muted">More films stream on our YouTube channel.</p>
          <Button href={SITE.socials.youtube} external variant="ghost">
            HekayaHaus on YouTube
          </Button>
        </div>
      </Room>
      <InvitationFloor />
    </>
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx < 0) return <NotFoundPage />;
  const p = PROJECTS[idx];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const level = pillarById(p.pillar).level;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: p.title, path: `/portfolio/${p.slug}` },
  ];
  // Case-study chapters render only when real, project-specific information has been provided.
  const chapters = [
    { k: 'The brief', v: p.brief },
    { k: 'The challenge', v: p.challenge },
    { k: 'The thinking', v: p.thinking },
    { k: 'The execution', v: p.execution },
    { k: 'The outcome', v: p.outcome },
  ].filter((c) => c.v);
  return (
    <>
      <Seo
        breadcrumbs={crumbs}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: p.title,
          genre: p.discipline,
          description: p.summary,
          creator: { '@id': `${SITE.url}/#organization` },
          image: `${SITE.url}/media/img/${p.cover}-1440.webp`,
        }}
      />
      <article className="project">
        <header className="project-hero" data-floor="04" data-floor-label={p.title}>
          <div className="container">
            <p className="scene">INT. HAUS — {level.toUpperCase()} — {p.discipline.toUpperCase()}</p>
            <h1 className="h1">{p.title}</h1>
            <p className="lead">{p.summary}</p>
          </div>
          {/* The signature move: the work arrives upside down and turns upright as you enter. */}
          <div className="container project-wall">
            <RoomFrame image={p.cover} ratio="cinema" flip priority sizes="100vw" heading={`INT. HAUS — ${level.toUpperCase()}`} />
          </div>
        </header>

        <section className="light project-text-room" data-floor="04" data-floor-label="The story">
          <div className="container project-body">
            <dl className="credits-block architect">
              {p.client && (
                <div>
                  <dt>Client</dt>
                  <dd>{p.client}</dd>
                </div>
              )}
              <div>
                <dt>We did</dt>
                <dd>{p.discipline}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{p.categories.join(' · ')}</dd>
              </div>
              <div>
                <dt>Rooms</dt>
                <dd>
                  {p.services.map((s) => (
                    <Link key={s.to} to={s.to}>
                      {s.label}
                    </Link>
                  ))}
                </dd>
              </div>
            </dl>
            <div className="project-text">
              {chapters.length > 0
                ? chapters.map((c) => (
                    <Reveal key={c.k} className="chapter">
                      <h2 className="scene">{c.k}</h2>
                      <p className="narrator">{c.v}</p>
                    </Reveal>
                  ))
                : p.body.map((para, i) => (
                    <Reveal as="p" key={i} className={i === 0 ? 'narrator project-first' : ''}>
                      {para}
                    </Reveal>
                  ))}
            </div>
          </div>
        </section>

        {p.video && (
          <Room floor="04" label="Screening room" heading="INT. HAUS — SCREENING ROOM" tone="room">
            <VideoPlayer video={p.video} label="Play film" />
          </Room>
        )}

        {p.gallery.length > 0 && (
          <Room floor="04" label="On the wall" heading="INT. HAUS — ON THE WALL">
            <ul className="mosaic">
              {p.gallery.map((g, i) => (
                <Reveal as="li" key={g} className={`mosaic-${i}`}>
                  <Img name={g} sizes="(min-width: 1024px) 50vw, 100vw" />
                </Reveal>
              ))}
            </ul>
          </Room>
        )}

        <section className="next-project" data-floor="04" data-floor-label="Next room">
          <Link to={`/portfolio/${next.slug}`} className="container next-project-link" data-cursor="Next">
            <span className="scene">Next room</span>
            <span className="h2">{next.title}</span>
            <span className="next-project-media" aria-hidden="true">
              <Img name={next.cover} sizes="30vw" decorative />
            </span>
            <ArrowIcon />
          </Link>
        </section>
      </article>
      <InvitationFloor />
    </>
  );
}
