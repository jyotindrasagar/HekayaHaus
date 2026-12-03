import { Link } from 'react-router-dom';
import { SITE } from '../data/site';
import { Seo } from '../lib/seo';
import { PageHero } from '../components/layout/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { Room } from '../components/ui/Room';
import { Button } from '../components/ui/Buttons';
import { ApplicationForm, DEPARTMENTS } from '../components/join/ApplicationForm';
import { FeatureList } from './OtherPages';

const PERKS = [
  { t: 'Real work', b: 'Get involved in projects for businesses and recognised brands.' },
  { t: 'Room to grow', b: 'Learn through execution, collaboration and responsibility.' },
  { t: 'Different perspectives', b: 'Work alongside people from creative, commercial and technical backgrounds.' },
  { t: 'Build something', b: 'Be part of a growing company where your contribution makes a difference.' },
];

function CrewLink() {
  return (
    <p className="muted">
      The people behind the walls — team, culture and hiring — live on{' '}
      <a className="inline-link" href={SITE.socials.crew} target="_blank" rel="noopener noreferrer">
        @hekayacrew
      </a>
      .
    </p>
  );
}

export function CareersPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Join the Haus', path: '/careers' },
  ];
  return (
    <>
      <Seo breadcrumbs={crumbs} />
      <PageHero
        scene="INT. HAUS — CREW FLOOR — JOIN THE HAUS"
        floor="CREW"
        floorLabel="Join the Haus"
        title={
          <>
            Don’t just look for a place to work. <em>Find a place to build.</em>
          </>
        }
        intro={
          <>
            <p className="lead">
              We’re always interested in meeting people who don’t stand still: the curious ones, who take initiative,
              challenge ideas, learn fast and care about the work they put their name on.
            </p>
            <CrewLink />
          </>
        }
        image="film-set-clapper"
        crumbs={crumbs}
      >
        <Button href="#apply">Apply to join us</Button>
      </PageHero>

      <Room floor="CREW" label="Life at the Haus" heading="INT. HAUS — CREW FLOOR — LIFE AT THE HAUS">
        <div className="split">
          <h2 className="h2">
            Turn ideas into things people <em>actually experience.</em>
          </h2>
          <ol className="caps">
            {PERKS.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 60}>
                <span className="architect">0{i + 1}</span>
                <h3 className="h4">{p.t}</h3>
                <p className="muted">{p.b}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Room>

      <Room floor="CREW" label="Opportunities" heading="INT. HAUS — CREW FLOOR — OPPORTUNITIES" tone="room">
        <h2 className="h3">Different talents. One Haus.</h2>
        <ul className="room-list compact">
          {DEPARTMENTS.map((d, i) => (
            <li key={d}>
              <a href="#apply">
                <span className="architect">{String(i + 1).padStart(2, '0')}</span>
                <span className="h4">{d}</span>
              </a>
            </li>
          ))}
        </ul>
      </Room>

      <Room floor="CREW" label="Application" heading="INT. HAUS — CREW FLOOR — APPLICATION" id="apply">
        <div className="contact-grid">
          <div className="stack">
            <h2 className="h2">Let’s get to know you.</h2>
            <p className="muted">Tell us a little about yourself, what you do and what you’d like to bring to HekayaHaus.</p>
            <p className="muted">We review every application and contact you if there’s a suitable opportunity.</p>
            <p>
              Prefer email? Send your profile to{' '}
              <a className="inline-link" href={`mailto:${SITE.hrEmail}`}>
                {SITE.hrEmail}
              </a>
              .
            </p>
          </div>
          <div className="form-card">
            <ApplicationForm />
          </div>
        </div>
      </Room>
    </>
  );
}

export function UniversityPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Join the Haus', path: '/careers' },
    { name: 'University partnerships', path: '/university-partnerships' },
  ];
  return (
    <>
      <Seo breadcrumbs={crumbs} />
      <PageHero
        scene="INT. HAUS — CREW FLOOR — UNIVERSITIES"
        floor="CREW"
        floorLabel="University partnerships"
        title={
          <>
            Great talent deserves the <em>right opportunity.</em>
          </>
        }
        intro={
          <p className="lead">
            The next generation of creative thinkers, marketers, entrepreneurs and technologists shouldn’t have to wait until
            graduation to experience the real world. Through placements, industry projects and mentorship, we create
            opportunities for students to learn and contribute.
          </p>
        }
        image="design-grid"
        crumbs={crumbs}
      >
        <Button href={`mailto:${SITE.hrEmail}?subject=${encodeURIComponent('University partnership enquiry')}`}>Explore a partnership</Button>
      </PageHero>
      <Room floor="CREW" label="Ways to partner" heading="INT. HAUS — CREW FLOOR — WAYS TO PARTNER">
        <div className="split">
          <h2 className="h3">Let’s build opportunities together.</h2>
          <div className="stack">
            <p className="lead">
              We welcome conversations with universities, colleges and educational institutions interested in internships,
              placements, industry projects, mentorship and collaborative initiatives.
            </p>
            <ul className="room-list compact">
              {['Internships', 'Placements', 'Industry projects', 'Mentorship', 'Collaborative initiatives'].map((t, i) => (
                <li key={t}>
                  <div>
                    <span className="architect">0{i + 1}</span>
                    <span className="h4">{t}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="muted">
              Partnership enquiries:{' '}
              <a className="inline-link" href={`mailto:${SITE.hrEmail}`}>
                {SITE.hrEmail}
              </a>
              . Partner institutions appear here once a partnership is formally established.
            </p>
          </div>
        </div>
      </Room>
    </>
  );
}

export function MentorshipPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Join the Haus', path: '/careers' },
    { name: 'Mentorship & collaborations', path: '/mentorship-collaborations' },
  ];
  return (
    <>
      <Seo breadcrumbs={crumbs} />
      <PageHero
        scene="INT. HAUS — CREW FLOOR — BEYOND BUSINESS"
        floor="CREW"
        floorLabel="Mentorship & collaborations"
        title={
          <>
            Building businesses. <em>Encouraging the next generation.</em>
          </>
        }
        intro={
          <p className="lead">
            Knowledge becomes more valuable when it’s shared, and experience means more when it helps someone else take their
            first step.
          </p>
        }
        image="portrait-lightbulb"
        crumbs={crumbs}
      />
      <Room floor="CREW" label="Featured by" heading="INT. HAUS — CREW FLOOR — FEATURED BY">
        <div className="split">
          <div className="stack">
            <h2 className="h3">Features, recognition and alumni.</h2>
            <p className="muted">
              Featured Alumni and Entrepreneurship &amp; Mentorship with AAFT, alongside press and exhibitions.
            </p>
          </div>
          <FeatureList />
        </div>
      </Room>
      <Room floor="CREW" label="Your next chapter" heading="INT. HAUS — CREW FLOOR — YOUR NEXT CHAPTER" tone="room">
        <div className="split">
          <h2 className="h2">
            Your next chapter could <em>start here.</em>
          </h2>
          <div className="stack">
            <p className="lead">
              Whether you’re looking to join our team, build a university partnership or collaborate with us, we’d love to hear
              from you.
            </p>
            <div className="row-actions">
              <Button to="/contact-us">Connect with HekayaHaus</Button>
              <Button to="/careers" variant="ghost">
                Join the Haus
              </Button>
            </div>
            <CrewLink />
            <Link to="/about#founder" className="text-link">
              <span>Meet the founder</span>
            </Link>
          </div>
        </div>
      </Room>
    </>
  );
}
