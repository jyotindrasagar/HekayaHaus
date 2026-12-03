import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CLIENTS, FEATURED_BY, HOUSE_RULES, METRICS, PROCESS, PROMISES, SITE, STATES } from '../../data/site';
import type { Pillar } from '../../data/services';
import type { MediaName } from '../../data/media.generated';
import { VIDEOS } from '../../data/videos';
import { Room, RoomFrame } from '../ui/Room';
import { Reveal } from '../ui/Reveal';
import { ArrowIcon, Button } from '../ui/Buttons';
import { VideoPlayer } from '../ui/VideoPlayer';
import { getCapabilities } from '../../lib/quality';

/** ROOF — Featured by + the credits wall. */
export function FeaturedByFloor() {
  return (
    <Room floor="R" label="Roof — credits" heading="INT. HAUS — ROOF — CREDITS" id="credits">
      <div className="credits">
        <div>
          <h2 className="h3">Featured by</h2>
          <p className="muted credits-note">Press, recognition and exhibitions.</p>
        </div>
        <ul className="featured-marks">
          {FEATURED_BY.map((f, i) => {
            const mark = (
              <>
                {f.logo ? <img src={f.logo} alt={f.name} /> : <span className="fm-name">{f.name}</span>}
                <span className="fm-detail architect">{f.detail}</span>
              </>
            );
            return (
              <Reveal as="li" key={f.name} delay={i * 70}>
                {f.href ? (
                  <a href={f.href} target="_blank" rel="noopener noreferrer" data-cursor="Read">
                    {mark}
                  </a>
                ) : (
                  <div>{mark}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>
      <div className="credit-wall">
        <p className="scene">Names on this wall are stories we were trusted with</p>
        <ul className="client-marks" aria-label={`Clients including ${CLIENTS.map((c) => c.name).join(', ')}`}>
          {CLIENTS.map((c) => (
            <li key={c.name}>
              <img src={c.logo} alt="" width={c.w} height={c.h} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
        <p className="muted credits-note">200+ client and brand collaborations. Some stories stay in the Haus.</p>
      </div>
    </Room>
  );
}

/** FLOOR 09 — the story: how a seen image becomes something felt. */
export function StoryFloor() {
  return (
    <Room floor="09" label="The story" heading="INT. HAUS — FLOOR 09 — THE STORY" id="story">
      <div className="story">
        <div className="story-copy">
          <Reveal as="h2" className="h2">
            The world comes in <em>upside down.</em> We turn it into something people feel.
          </Reveal>
          <Reveal as="p" className="lead" delay={80}>
            HekayaHaus is a tower on the Dubai skyline, built as a camera. Every floor is a dark room with one small opening
            facing the city. What comes through lands on the back wall upside down: that is the world as it is seen. Inside,
            the team turns it the right way up and makes it into something people feel.
          </Reveal>
          <Reveal as="p" className="muted" delay={140}>
            A camera works that way, and so does the eye: the image on the retina is inverted and the brain sets it upright.
            Seeing is optics. Feeling is what the mind makes of it.
          </Reveal>
          <Reveal className="story-name" delay={180}>
            <p>
              <span className="architect">Haus</span> is the tower — the structural, seen half.
            </p>
            <p>
              <span className="architect">Hekaya</span> is the story playing on the wall inside it — the human, felt half.
            </p>
          </Reveal>
        </div>
        <ol className="states">
          {STATES.map((s, i) => (
            <Reveal as="li" key={s.k} delay={i * 90}>
              <span className="architect">0{i + 1}</span>
              <h3 className="h4">{s.k}</h3>
              <p className="muted">{s.b}</p>
            </Reveal>
          ))}
        </ol>
      </div>
      <Reveal className="story-felt">
        <p className="narrator h4">
          You’ve spent money. You’ve trusted people. You’ve been left with work that looked good but did nothing for the
          business. You’re looking for a partner who grows the brand, builds something people remember and turns attention
          into real sales.
        </p>
      </Reveal>
    </Room>
  );
}

/** FLOOR 08 — the screening room. The poster flips upright as you arrive; the film streams from its host. */
export function ScreeningFloor() {
  return (
    <Room floor="08" label="Screening room" heading="INT. HAUS — FLOOR 08 — SCREENING ROOM" id="showreel" tone="room">
      <div className="screening-head">
        <Reveal as="h2" className="h2">
          Seen. <em>Then felt.</em>
        </Reveal>
        <Reveal as="p" className="muted" delay={80}>
          Commercials, events, CGI and campaigns from the archive. Press play and the reel streams at full quality.
        </Reveal>
      </div>
      <Reveal className="screening-player">
        <VideoPlayer video={VIDEOS.showreel} />
      </Reveal>
    </Room>
  );
}

/** A level of the tower (The Lens / The Studios / The Street) showing its services with real photographs. */
export function PillarFloor({ pillar, floor }: { pillar: Pillar; floor: string }) {
  const [active, setActive] = useState(0);
  const img: MediaName = pillar.services[active]?.image ?? pillar.image;
  return (
    <Room floor={floor} label={`${pillar.level} — ${pillar.name}`} heading={pillar.scene} id={`level-${pillar.id}`}>
      <div className="level">
        <div className="level-side">
          <p className="architect level-kicker">
            {pillar.level} · Pillar {pillar.n} — {pillar.name}
          </p>
          <Reveal as="h2" className="h2">
            {pillar.level}
          </Reveal>
          <Reveal as="p" className="lead" delay={60}>
            {pillar.does} {pillar.line}
          </Reveal>
          <div className="level-frame">
            <RoomFrame
              key={img}
              image={img}
              ratio="wide"
              flip
              sizes="(min-width: 1024px) 40vw, 100vw"
              heading={`${pillar.scene} · ${pillar.services[active]?.name ?? ''}`}
            />
          </div>
          {pillar.wall && (
            <ul className="level-wall">
              {pillar.wall.slice(1, 5).map((w) => (
                <li key={w} className="narrator">
                  {w}
                </li>
              ))}
            </ul>
          )}
        </div>
        <ol className="services">
          {pillar.services.map((s, i) => (
            <li key={s.name} className={i === active ? 'is-active' : ''} onMouseEnter={() => setActive(i)} onFocusCapture={() => setActive(i)}>
              <span className="architect services-n">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="h4">{s.name}</h3>
                <p className="muted">{s.body[s.body.length > 1 ? 1 : 0]}</p>
                {s.link && (
                  <Link className="text-link" to={s.link}>
                    <span>Learn more</span>
                    <ArrowIcon />
                  </Link>
                )}
              </div>
            </li>
          ))}
          <li className="services-cta">
            <Button to={pillar.route} variant="ghost">
              {pillar.cta}
            </Button>
          </li>
        </ol>
      </div>
    </Room>
  );
}

/** FLOOR 03 — five rooms, one project. */
export function ProcessFloor() {
  return (
    <Room floor="03" label="Five rooms" heading="INT. HAUS — FLOOR 03 — FIVE ROOMS, ONE PROJECT" id="process">
      <div className="section-head">
        <Reveal as="h2" className="h2">
          Good work doesn’t happen <em>by accident.</em>
        </Reveal>
        <Reveal as="p" className="lead muted" delay={80}>
          Behind every strong outcome is a clear understanding of what needs to happen, why it matters and who is responsible.
          The process keeps the thinking sharp and the execution accountable.
        </Reveal>
      </div>
      <ol className="five-rooms">
        {PROCESS.map((p, i) => (
          <Reveal as="li" key={p.n} delay={i * 80} className="five-room">
            <RoomFrame image={p.image as MediaName} ratio="square" sizes="(min-width: 1024px) 18vw, 50vw" flip heading={`ROOM ${p.n}`} />
            <h3 className="h4">
              <span className="architect">{p.n}</span> {p.title}
            </h3>
            <p className="narrator five-line">{p.line}</p>
            <p className="muted">{p.body}</p>
          </Reveal>
        ))}
      </ol>
    </Room>
  );
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || getCapabilities().reducedMotion) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1600);
        setN(Math.round(value * (1 - Math.pow(1 - k, 4))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return (
    <span ref={ref} className="metric-value narrator" aria-label={`${value}${suffix}`}>
      <span aria-hidden="true">
        {n}
        {suffix}
      </span>
    </span>
  );
}

/** FLOOR 02 — the work speaks. */
export function ResultsFloor() {
  return (
    <Room floor="02" label="The work speaks" heading="INT. HAUS — FLOOR 02 — THE WORK SPEAKS" id="results" tone="room">
      <div className="results-head">
        <Reveal as="h2" className="h2">
          Experience matters. <em>Evidence matters more.</em>
        </Reveal>
        <Reveal as="p" className="muted" delay={80}>
          Trust should never depend on how confidently someone sells their services. It should come from the work they’ve
          done, the people they’ve worked with and the results they can stand behind.
        </Reveal>
      </div>
      <ul className="metrics">
        {METRICS.map((m, i) => (
          <Reveal as="li" key={m.label} delay={i * 80}>
            <Counter value={m.value} suffix={m.suffix} />
            <span className="architect metric-label">{m.label}</span>
          </Reveal>
        ))}
      </ul>
    </Room>
  );
}

/** FLOOR 01 — the invitation, written in light on an empty, lit room. */
export function InvitationFloor() {
  return (
    <Room floor="01" label="The invitation" heading="INT. HAUS — FLOOR 01 — A NEW ROOM" id="invitation">
      <div className="invitation">
        <RoomFrame
          ratio="cinema"
          flip
          words={<span className="projected invitation-words">{SITE.invitation}</span>}
          heading="INT. HAUS — FLOOR 01 — EMPTY, LIT"
          trace
        />
        <div className="invitation-copy">
          <Reveal as="p" className="lead">
            You can keep doing things the way they’ve always been done. Or you can start building what comes next. Tell us
            where you want to take your business.
          </Reveal>
          <Reveal className="invitation-actions" delay={80}>
            <Button href={SITE.calendar} external>
              Book a discovery call
            </Button>
            <Button href={SITE.whatsappUrl} external variant="ghost">
              WhatsApp {SITE.whatsappDisplay}
            </Button>
          </Reveal>
          <Reveal as="p" className="muted" delay={140}>
            “{SITE.discovery}”
          </Reveal>
        </div>
      </div>
    </Room>
  );
}

/** FOUNDATIONS — the five House Rules the tower stands on. */
export function FoundationsFloor() {
  return (
    <Room floor="FDN" label="Foundations" heading="INT. HAUS — FOUNDATIONS — HOUSE RULES" id="house-rules" tone="room" aperture={false}>
      <div className="foundations">
        <Reveal as="h2" className="h2">
          What the tower <em>stands on.</em>
        </Reveal>
        <ol className="rules">
          {HOUSE_RULES.map((r, i) => (
            <Reveal as="li" key={r.t} delay={i * 70}>
              <span className="architect">Rule {i + 1}</span>
              <h3 className="h4">{r.t}</h3>
              <p className="muted">{r.b}</p>
            </Reveal>
          ))}
        </ol>
        <ul className="promises">
          {PROMISES.map((p) => (
            <li key={p} className="narrator">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </Room>
  );
}
