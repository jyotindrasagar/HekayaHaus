import { Link, useParams } from 'react-router-dom';
import { CLIENTS, FEATURED_BY, FOUNDER, HOME_FAQS, SITE } from '../data/site';
import { ARTICLES, JOURNAL_CATEGORIES } from '../data/journal';
import { Seo, faqSchema } from '../lib/seo';
import { PageHero } from '../components/layout/PageHero';
import { Img } from '../components/ui/Img';
import { Reveal } from '../components/ui/Reveal';
import { Room } from '../components/ui/Room';
import { ArrowIcon, Button } from '../components/ui/Buttons';
import { FAQ } from '../components/ui/FAQ';
import { ContactDetails } from '../components/home/ContactDetails';
import { ContactForm } from '../components/home/ContactForm';
import { FoundationsFloor, InvitationFloor } from '../components/home/Floors';
import NotFoundPage from './NotFoundPage';

/** Press / recognition list, shared by About and Mentorship. */
export function FeatureList() {
  return (
    <ul className="feature-list">
      {FEATURED_BY.map((f) => {
        const inner = (
          <>
            <span className="h4">{f.name}</span>
            <span className="architect muted">{f.detail}</span>
            {f.href && <ArrowIcon dir="up-right" />}
          </>
        );
        return (
          <Reveal as="li" key={f.name}>
            {f.href ? (
              <a href={f.href} target="_blank" rel="noopener noreferrer" data-cursor="Read">
                {inner}
              </a>
            ) : (
              <div>{inner}</div>
            )}
          </Reveal>
        );
      })}
    </ul>
  );
}

export function AboutPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ];
  return (
    <>
      <Seo
        breadcrumbs={crumbs}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: FOUNDER.name,
          jobTitle: 'Founder',
          worksFor: { '@id': `${SITE.url}/#organization` },
          image: `${SITE.url}/media/img/${FOUNDER.image}-960.webp`,
          sameAs: [FOUNDER.linkedin, FOUNDER.instagram, FOUNDER.feature],
        }}
      />
      <PageHero
        scene="INT. HAUS — FLOOR 10 — ABOUT"
        floor="10"
        floorLabel="About"
        title={
          <>
            We didn’t build HekayaHaus to make more noise. <em>We built it to make things matter.</em>
          </>
        }
        intro={
          <>
            <p className="lead">
              There are businesses with real ideas that never get the attention they deserve, brands with potential that
              struggle to find their voice, and people with big ambitions who need the right people beside them.
            </p>
            <p className="muted">
              We saw a better way to help them move forward: creativity, strategy and technology in one house, working as one
              team.
            </p>
          </>
        }
        image="film-set-clapper"
        crumbs={crumbs}
      />

      <Room floor="10" label="The name" heading="INT. HAUS — FLOOR 10 — THE NAME">
        <div className="split">
          <div className="about-name">
            <p className="h2">
              <em>Hekaya</em> means story.
            </p>
            <p className="h2">
              <em>Haus</em> means home.
            </p>
            <p className="arabic-sign arabic" lang="ar" dir="rtl">
              حكاية
            </p>
          </div>
          <div className="stack">
            <Reveal as="p" className="lead">
              Haus is the tower — the structural, seen half. Hekaya is the story playing on the wall inside it — the human, felt
              half. Together they are a creative home for ideas, people and businesses ready to become something more.
            </Reveal>
            <Reveal as="p" className="muted">
              What started with a love of visual storytelling has grown into a creative media, marketing and technology
              company working with businesses and recognised brands across different markets — over 200 client and brand
              collaborations, and the same standard on every brief.
            </Reveal>
            <Reveal as="p" className="narrator h4">
              {SITE.concept} {SITE.explainer}
            </Reveal>
          </div>
        </div>
      </Room>

      <Room floor="10" label="Meet the founder" heading="INT. HAUS — FLOOR 10 — MEET THE FOUNDER" id="founder" tone="room">
        <div className="founder">
          <Reveal className="founder-photo">
            <Img name={FOUNDER.image} sizes="(min-width: 1024px) 34vw, 90vw" alt={`${FOUNDER.name}, ${FOUNDER.role}`} />
            <p className="scene founder-datum">{FOUNDER.name} · {FOUNDER.role}</p>
          </Reveal>
          <div className="founder-copy">
            <p className="architect muted">Meet the founder</p>
            <h2 className="h2">{FOUNDER.name}</h2>
            {FOUNDER.story.map((s) => (
              <Reveal as="p" key={s.slice(0, 24)} className="muted">
                {s}
              </Reveal>
            ))}
            <Reveal as="blockquote" className="founder-quote narrator">
              “{FOUNDER.quote}”
            </Reveal>
            <ul className="founder-facts architect">
              {FOUNDER.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="founder-links">
              <Button href={FOUNDER.linkedin} external variant="ghost">
                LinkedIn
              </Button>
              <Button href={FOUNDER.feature} external variant="ghost">
                UAE Stories feature
              </Button>
              <Button href={FOUNDER.instagram} external variant="ghost">
                Instagram
              </Button>
            </div>
          </div>
        </div>
      </Room>

      <Room floor="10" label="Experience" heading="INT. HAUS — FLOOR 10 — EXPERIENCE">
        <div className="split">
          <h2 className="h2">
            More than one kind of <em>ambition.</em>
          </h2>
          <div className="stack">
            <Reveal as="p" className="lead">
              From international brand campaigns and large-scale sporting experiences to growing businesses building their
              identity, our experience spans different challenges and creative environments.
            </Reveal>
            <Reveal as="p" className="muted">
              We bring those experiences into every new brief — with the understanding that every client deserves attention,
              whatever the size of the project.
            </Reveal>
            <ul className="client-marks small" aria-label={CLIENTS.map((c) => c.name).join(', ')}>
              {CLIENTS.map((c) => (
                <li key={c.name}>
                  <img src={c.logo} alt="" width={c.w} height={c.h} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Room>

      <Room floor="10" label="Featured by" heading="INT. HAUS — FLOOR 10 — FEATURED BY" tone="room">
        <div className="split">
          <div className="stack">
            <h2 className="h3">Featured by</h2>
            <p className="muted">Press, recognition and exhibitions — and the next generation we encourage along the way.</p>
            <Button to="/mentorship-collaborations" variant="ghost">
              Mentorship &amp; collaborations
            </Button>
          </div>
          <FeatureList />
        </div>
      </Room>

      <InvitationFloor />
      <FoundationsFloor />
    </>
  );
}

export function InsightsPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Journal', path: '/blogs' },
  ];
  const featured = ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
  const rest = ARTICLES.filter((a) => a !== featured);
  return (
    <>
      <Seo breadcrumbs={crumbs} />
      <PageHero
        scene="INT. HAUS — LIBRARY — THE JOURNAL"
        floor="LIB"
        floorLabel="The journal"
        title={
          <>
            Better thinking makes <em>better business.</em>
          </>
        }
        intro={
          <p className="lead">
            The way people discover brands is changing, and so is the way businesses grow. Here we write about the ideas and
            shifts shaping creativity, marketing, business and technology. No recycled advice.
          </p>
        }
        crumbs={crumbs}
        tags={[...JOURNAL_CATEGORIES]}
      />
      <Room floor="LIB" label="Editor’s pick" heading="INT. HAUS — LIBRARY — EDITOR’S PICK">
        <Link to={`/blogs/${featured.slug}`} className="journal-featured tilt" data-cursor="Read">
          <div className="tile-media">
            <Img name={featured.image} sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div className="stack">
            <p className="architect muted">
              {featured.category} · {featured.readTime}
            </p>
            <h2 className="h3">{featured.title}</h2>
            <p className="muted">{featured.description}</p>
            <span className="text-link">
              <span>Read the article</span>
              <ArrowIcon />
            </span>
          </div>
        </Link>
        <ul className="tiles">
          {rest.map((a) => (
            <Reveal as="li" key={a.slug} className="tile">
              <Link to={`/blogs/${a.slug}`} data-cursor="Read" className="tilt">
                <div className="tile-media">
                  <Img name={a.image} sizes="(min-width: 1024px) 33vw, 100vw" />
                </div>
                <h3 className="h4">{a.title}</h3>
                <p className="architect muted">
                  {a.category} · {a.readTime}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Room>
    </>
  );
}

export function ArticlePage() {
  const { slug } = useParams();
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return <NotFoundPage />;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Journal', path: '/blogs' },
    { name: a.title, path: `/blogs/${a.slug}` },
  ];
  const date = new Date(a.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <>
      <Seo
        type="article"
        breadcrumbs={crumbs}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: a.title,
          description: a.description,
          datePublished: a.date,
          image: `${SITE.url}/media/img/${a.image}-1440.webp`,
          author: { '@type': 'Organization', name: SITE.name },
          publisher: { '@id': `${SITE.url}/#organization` },
          mainEntityOfPage: `${SITE.url}/blogs/${a.slug}`,
        }}
      />
      <article>
        <PageHero
          scene={`INT. HAUS — LIBRARY — ${a.category.toUpperCase()}`}
          floor="LIB"
          floorLabel="Article"
          title={a.title}
          intro={
            <p className="architect muted">
              {date} · {a.readTime}
            </p>
          }
          image={a.image}
          crumbs={crumbs}
        />
        <section className="light article-room" data-floor="LIB" data-floor-label="Reading">
          <div className="container article-body">
            {a.body.map((para, i) =>
              para.startsWith('## ') ? (
                <h2 key={i} className="h4">
                  {para.slice(3)}
                </h2>
              ) : (
                <p key={i} className={i === 0 ? 'narrator article-first' : ''}>
                  {para}
                </p>
              ),
            )}
          </div>
        </section>
        <Room floor="LIB" label="Talk to us" heading="INT. HAUS — LIBRARY — A QUESTION WORTH DISCUSSING">
          <div className="split">
            <h2 className="h2">Have a challenge worth discussing?</h2>
            <div className="stack">
              <p className="lead">Let’s turn a good question into a better direction.</p>
              <Button to="/contact-us">Talk to our team</Button>
            </div>
          </div>
        </Room>
      </article>
    </>
  );
}

export function ContactPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact-us' },
  ];
  return (
    <>
      <Seo breadcrumbs={crumbs} jsonLd={faqSchema(HOME_FAQS)} />
      <PageHero
        scene="INT. HAUS — GROUND FLOOR — RECEPTION"
        floor="G"
        floorLabel="Contact"
        title={
          <>
            Tell us what you’ve been <em>trying to build.</em>
          </>
        }
        intro={
          <>
            <p className="lead">
              Maybe your business is ready for its next chapter. Maybe you’ve invested in marketing before and haven’t seen the
              results you expected. Maybe there’s an idea you’ve been sitting on.
            </p>
            <p className="muted">
              Whatever brings you here, we’d like to understand it. No assumptions, no ready-made packages — just a conversation
              about where you are and where you want to go.
            </p>
          </>
        }
        crumbs={crumbs}
      />
      <Room floor="G" label="Your story" heading="INT. HAUS — GROUND FLOOR — YOUR STORY" tone="room">
        <div className="contact-grid">
          <div className="form-card">
            <h2 className="h3">Let’s start with your story.</h2>
            <p className="muted">A little about you helps us make the first conversation more meaningful.</p>
            <ContactForm />
          </div>
          <div className="stack">
            <h2 className="h4">Prefer a direct conversation?</h2>
            <ContactDetails />
            <div className="row-actions">
              <Button href={SITE.whatsappUrl} external>
                Connect on WhatsApp
              </Button>
              <Button href={SITE.calendar} external variant="ghost">
                Book a discovery call
              </Button>
            </div>
            <p className="muted">“{SITE.discovery}”</p>
          </div>
        </div>
      </Room>
      <Room floor="G" label="Questions" heading="INT. HAUS — GROUND FLOOR — QUESTIONS">
        <div className="split">
          <h2 className="h3">Questions, answered.</h2>
          <FAQ items={HOME_FAQS} />
        </div>
      </Room>
    </>
  );
}

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const isPrivacy = kind === 'privacy';
  const path = isPrivacy ? '/privacy-policy' : '/terms';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: title, path },
  ];
  return (
    <>
      <Seo breadcrumbs={crumbs} />
      <PageHero scene="INT. HAUS — BASEMENT — RECORDS" floor="B" floorLabel={title} title={title} intro={<p className="muted">{SITE.legalName} · {SITE.location}</p>} crumbs={crumbs} />
      <section className="light legal-room" data-floor="B" data-floor-label="Records">
        <div className="container legal">
          {isPrivacy ? (
            <>
              <h2 className="h4">Information we collect</h2>
              <p>When you submit an enquiry or a job application we receive the details you provide: for example your name, email address, phone number, the service you are interested in and your message, and — for applications — your CV, portfolio and the information on the form. If you book a call, the booking is handled by Google Calendar under Google’s own terms.</p>
              <h2 className="h4">How we use it</h2>
              <p>We use these details only to respond to your enquiry, to discuss a potential project or to assess your application. Your information stays with our team; we do not sell it.</p>
              <h2 className="h4">Analytics</h2>
              <p>This website uses privacy-friendly, cookieless Vercel Web Analytics and Speed Insights to understand aggregate traffic and site performance. Embedded videos are served from external players (such as YouTube’s privacy-enhanced mode) only after you press play.</p>
              <h2 className="h4">Your choices</h2>
              <p>To access, correct or delete the information you have sent us, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> (or <a href={`mailto:${SITE.hrEmail}`}>{SITE.hrEmail}</a> for applications).</p>
            </>
          ) : (
            <>
              <h2 className="h4">Use of this website</h2>
              <p>This website is operated by {SITE.legalName}. By using it you agree to use it lawfully and not to interfere with its operation.</p>
              <h2 className="h4">Intellectual property</h2>
              <p>All work, imagery, video, text and branding shown on this website belong to HekayaHaus or to the respective clients and rights holders, and are shown for portfolio purposes with permission. Client names and logos are trademarks of their owners. Nothing may be reproduced without written permission.</p>
              <h2 className="h4">No offer</h2>
              <p>Information on this site is provided for general purposes. Projects, pricing, timelines and media placements are confirmed only in a written proposal and remain subject to availability.</p>
              <h2 className="h4">Contact</h2>
              <p>Questions about these terms: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
