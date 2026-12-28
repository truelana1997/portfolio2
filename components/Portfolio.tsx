'use client';

import { useEffect, useRef, useState } from 'react';
import Awards from '@/components/Awards';
import PhotoStack from '@/components/PhotoStack';
import ProjectAbout from '@/components/ProjectAbout';
import ProjectMedia from '@/components/ProjectMedia';
import SoundWords from '@/components/SoundWords';
import { introduction } from '@/content/introduction';
import { projects, youngLions, type Project } from '@/content/projects';
import { assetUrl } from '@/lib/basePath';

const EMAIL = 'lanabachaliashvili@gmail.com';
const LINKEDIN = 'linkedin.com/in/lana-bachaliashvili-825432110';

// Shown at the top of the page and again at its end.
const contactLinks = (
  <>
    <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
    <li><a href={`https://${LINKEDIN}`} target="_blank" rel="noopener noreferrer">{LINKEDIN}</a></li>
  </>
);

// How close to a requested position counts as arrived (scrollY is fractional).
const ARRIVED_PX = 2;
// Deadband around the point where one project hands over to the next. Trackpad
// momentum wobbles by a few pixels, and without this the marker would flip to
// the neighbouring project and back.
const HYSTERESIS_PX = 32;
// How far the page may drift away from a clicked project before the click is
// considered abandoned. Leftover momentum at the moment of the click is not.
const JUMP_DRIFT_PX = 80;
// No scroll events for this long means the page has come to rest.
const SETTLE_MS = 300;

// The timeline rail's stops: every brand, then the Young Lions box as one.
const LIONS_ID = 'young-lions';
// Neighbouring projects for one brand (the same `tab`) share a stop, which leads
// to the first of them and stays active until the last has passed.
const brands = projects.reduce<Project[][]>((groups, project) => {
  const group = groups.at(-1);
  if (group && project.tab && group[0].tab === project.tab) group.push(project);
  else groups.push([project]);
  return groups;
}, []);
// In-house work sits under its company's heading, which is where its stop leads.
const isCompany = (group: Project[]) => group[0].context === 'In-house';
const stopId = (group: Project[]) => (isCompany(group) ? `company-${group[0].id}` : group[0].id);
// One project keeps its month; several, or a span of months, are cut to years.
const railDate = (group: Project[]) => {
  const years = group.flatMap(({ period }) => period.match(/\d{4}/g) ?? []).sort();
  const [first, last] = [years[0], years[years.length - 1]];
  if (first !== last) return `${first}–${last}`;
  return group.length === 1 ? group[0].period.replace(' · estimated', '') : first;
};
const stops = [
  ...brands.map((group) => ({
    id: stopId(group),
    title: group[0].tab ?? group[0].title,
    date: railDate(group),
    star: group.some(({ star }) => star),
  })),
  { id: LIONS_ID, title: 'Young Lions', date: '2024', star: true },
];

/** One project. In-house work leaves its context, year and company to the
    heading it sits under. */
const renderProject = (project: Project) => (
  <article
    key={project.id}
    id={`project-${project.id}`}
    className={`project ${project.star ? 'is-starred' : ''}`}
    tabIndex={-1}
  >
    {project.context !== 'In-house' && (
      <div className="project-meta">
        <p>{project.context}</p>
      </div>
    )}
    <div className="project-grid">
      <ProjectMedia project={project} />
      <div className="project-copy">
        <h2>{project.title}</h2>
        {project.context !== 'In-house' && (
          <dl className="project-facts">
            <div><dt>Year</dt><dd>{project.period.replace(' · estimated', '')}</dd></div>
            {project.agency && <div><dt>Agency</dt><dd>{project.agency}</dd></div>}
            {project.client && <div><dt>Client</dt><dd>{project.client}{project.clientType && <span className="client-type">{project.clientType}</span>}</dd></div>}
          </dl>
        )}
        {project.summary && (
          <>
            <h3 className="about-label">About</h3>
            <ProjectAbout text={project.summary} />
          </>
        )}
        {project.publications && (
          <ul className="publications">
            {project.publications.map((publication) => (
              <li key={publication.href}>
                <a href={assetUrl(publication.href)} target="_blank" rel="noopener noreferrer">{publication.label}</a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  </article>
);

export default function Portfolio() {
  const [activeId, setActiveId] = useState(stops[0].id);
  // The rail stays off the screen until the introduction has been scrolled past.
  const [railShown, setRailShown] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLElement>(null);
  // A click animates the page past every section on the way to its target. The
  // marker holds the clicked project for as long as the page keeps closing in on
  // it, rather than following each section in turn. Wheel or touch input alone
  // must not release it: the page often carries on to the target regardless, and
  // the marker would drop back to an earlier project and catch up again.
  const jumpRef = useRef<{ y: number; closest: number } | null>(null);

  useEffect(() => {
    let frame: number | undefined;
    let settleTimer: number | undefined;

    const update = () => {
      frame = undefined;
      // Measure against the viewport rather than offsetTop: the reading line is
      // just above the middle of the screen, and rects stay correct even after
      // images load and shift the page. Unlike an intersection observer, this
      // works for very tall cards and on short mobile viewports.
      const readingLine = window.innerHeight * 0.38;
      const rects = stops.map((stop) => document.getElementById(`project-${stop.id}`)?.getBoundingClientRect());
      const tops = rects.map((rect) => rect?.top ?? Infinity);
      const last = stops.length - 1;

      // The deepest project whose top has passed a given line.
      const deepestAbove = (line: number) => {
        const firstBelow = tops.findIndex((top) => top > line);
        return firstBelow === -1 ? last : Math.max(0, firstBelow - 1);
      };

      // A rail too narrow for every item drifts along with the page. Animating
      // it to re-centre on each change instead made the marker leap to the next
      // item and then slide back to where the previous one had been.
      const rail = timelineRef.current;
      const items = rail?.querySelectorAll<HTMLElement>('.timeline-item');
      if (rail && items?.length === stops.length) {
        const index = deepestAbove(readingLine);
        const end = index < last ? tops[index + 1] : rects[last]?.bottom ?? Infinity;
        const progress = Math.min(1, Math.max(0, (readingLine - tops[index]) / (end - tops[index])));
        const left = items[index].offsetLeft;
        const right = index < last ? items[index + 1].offsetLeft : left + items[index].offsetWidth;
        rail.scrollLeft = left + (right - left) * progress - rail.clientWidth / 2;
      }

      // Shown once the end of the introduction passes the reading line, hidden
      // when it comes back down, with the same deadband as the marker.
      const heroEnd = heroRef.current?.getBoundingClientRect().bottom ?? 0;
      setRailShown((shown) => heroEnd <= readingLine + (shown ? HYSTERESIS_PX : 0));

      if (jumpRef.current !== null) return;

      const advanceIndex = deepestAbove(readingLine - HYSTERESIS_PX);
      const retreatIndex = deepestAbove(readingLine + HYSTERESIS_PX);
      // On a tall screen the last project can never reach the reading line, so
      // the foot of the page activates it — with the same deadband on leaving.
      const toBottom = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;

      setActiveId((currentId) => {
        const current = stops.findIndex((stop) => stop.id === currentId);
        if (toBottom <= (current === last ? HYSTERESIS_PX : ARRIVED_PX)) return stops[last].id;
        return stops[Math.min(Math.max(current, advanceIndex), retreatIndex)].id;
      });
    };

    const schedule = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(update);
    };

    const settle = () => {
      const jump = jumpRef.current;
      jumpRef.current = null;
      // Arrived: keep the clicked project, even where the page ran out before
      // its section could reach the reading line. Stopped short: catch up.
      if (jump && Math.abs(window.scrollY - jump.y) > ARRIVED_PX) schedule();
    };

    const onScroll = () => {
      const jump = jumpRef.current;
      if (jump) {
        const distance = Math.abs(window.scrollY - jump.y);
        jump.closest = Math.min(jump.closest, distance);
        window.clearTimeout(settleTimer);
        if (distance > jump.closest + JUMP_DRIFT_PX) jumpRef.current = null;
        else settleTimer = window.setTimeout(settle, SETTLE_MS);
      }
      schedule();
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.clearTimeout(settleTimer);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, []);

  function jumpTo(id: string) {
    const section = document.getElementById(`project-${id}`);
    if (!section) return;
    setActiveId(id);

    // Clamp to what the page can actually scroll to, so arrival is reachable
    // for the last projects on the timeline.
    const furthest = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const destination = Math.min(Math.max(0, window.scrollY + section.getBoundingClientRect().top - 16), furthest);
    const distance = Math.abs(window.scrollY - destination);
    if (distance <= ARRIVED_PX) return;

    jumpRef.current = { y: destination, closest: distance };
    window.scrollTo({ top: destination, behavior: 'smooth' });
  }

  return (
    <main>
      <header className="hero" id="top" ref={heroRef}>
        <div className="hero-head">
          <div className="hero-text">
            <h1>Lana<br />Bachaliashvili</h1>
          </div>
          <ul className="hero-contact">
            {contactLinks}
          </ul>
        </div>
        <div className="story">
          {introduction.map(({ text, photos, aside, sound }, index) => {
            const startsWithPicture = index % 2 === 0;
            const pictures = photos && <PhotoStack photos={photos} side={startsWithPicture ? 'left' : 'right'} />;
            const [before, after] = sound ? text.split(sound.words) : [text, ''];
            return (
              <div key={text} className={`story-row ${photos ? 'has-photo' : ''} ${startsWithPicture ? 'starts-with-photo' : ''} ${aside ? 'has-aside' : ''}`}>
                {startsWithPicture && pictures}
                <div className="story-text">
                  {index === 0 && <p className="story-greeting">Hey, I’m Lana,</p>}
                  {/* The words that play a sound keep their quote marks on the same line. */}
                  <p>{sound ? <>{before.slice(0, -1)}<span className="keep-together">{before.slice(-1)}<SoundWords {...sound} />{after.slice(0, 1)}</span>{after.slice(1)}</> : text}</p>
                </div>
                {!startsWithPicture && pictures}
                {aside && <PhotoStack photos={[aside]} side="right" />}
              </div>
            );
          })}
          <p>Here you can find my projects</p>
        </div>
      </header>

      <div className="projects">
        {brands.map((group) =>
          isCompany(group) ? (
            // Projects made inside one company: its name once, then the projects.
            <section key={group[0].id} id={`project-${stopId(group)}`} className="company" tabIndex={-1} aria-labelledby={stopId(group)}>
              <div className="company-head">
                <p className="eyebrow">{group[0].context} · {group[0].period}</p>
                <h2 id={stopId(group)}>{group[0].client}{group[0].clientType && <span className="client-type">{group[0].clientType}</span>}</h2>
              </div>
              {group.map(renderProject)}
            </section>
          ) : (
            group.map(renderProject)
          ),
        )}
      </div>

      {/* Competitions, kept out of the run of projects: one box, oldest first. */}
      <section id={`project-${LIONS_ID}`} className="lions" tabIndex={-1} aria-labelledby="lions-title">
        <p className="eyebrow">Competitions</p>
        <h2 id="lions-title">Cannes Young Lions</h2>
        <p className="lions-story">While working in a creative agency (my dream one), I met Nino Totladze (my partner in crime), and that was the beginning of the chapter called “Cannes Young Lions”. It was a perfect match. What we did, we did with passion. We won a gold medal in Georgia, and brought a medal for the country from Cannes after a long time.</p>
        <p className="lions-story">P.S. I ❤️ Nino</p>
        <div className="lions-entries">
          {youngLions.map((entry) => (
            <article key={entry.id} id={`lion-${entry.id}`} className="lion">
              {entry.photos?.flat().slice(0, 1).map((photo) => (
                <img key={photo.src} className="lion-image" src={assetUrl(photo.src)} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
              ))}
              {entry.awards && <Awards awards={entry.awards} />}
              <h3>{entry.title}</h3>
              <dl className="project-facts">
                <div><dt>Date</dt><dd>{entry.period}</dd></div>
                {entry.client && <div><dt>Client</dt><dd>{entry.client}{entry.clientType && <span className="client-type">{entry.clientType}</span>}</dd></div>}
              </dl>
              <ProjectAbout text={entry.summary} />
              {entry.publications && (
                <ul className="publications">
                  {entry.publications.map((publication) => (
                    <li key={publication.href}>
                      <a href={assetUrl(publication.href)} target="_blank" rel="noopener noreferrer">{publication.label}</a>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      <footer className="closing" aria-labelledby="contact-title">
        <h2 id="contact-title">Get in touch</h2>
        <ul className="closing-contact">{contactLinks}</ul>
        <p>P.S. I don’t require visa sponsorship :D</p>
      </footer>

      <nav className={`timeline ${railShown ? 'is-shown' : ''}`} aria-label="Project timeline" ref={timelineRef}>
        <div className="timeline-track">
          {stops.map((stop) => (
            <button
              type="button"
              key={stop.id}
              data-timeline-id={stop.id}
              className={`timeline-item ${activeId === stop.id ? 'is-active' : ''} ${stop.star ? 'is-starred' : ''}`}
              onClick={() => jumpTo(stop.id)}
              aria-current={activeId === stop.id ? 'step' : undefined}
            >
              <span className="timeline-dot" aria-hidden>{stop.star ? '✦' : ''}</span>
              <span className="timeline-label">{stop.title}</span>
              <span className="timeline-date">{stop.date}</span>
            </button>
          ))}
        </div>
      </nav>
    </main>
  );
}
