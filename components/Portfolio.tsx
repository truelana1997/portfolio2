'use client';

import { useEffect, useRef, useState } from 'react';
import { projects } from '@/content/projects';
import { assetUrl } from '@/lib/basePath';

const EMAIL = 'lanabachaliashvili@gmail.com';
const LINKEDIN = 'linkedin.com/in/lana-bachaliashvili-825432110';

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

export default function Portfolio() {
  const [activeId, setActiveId] = useState(projects[0].id);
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
      const rects = projects.map((project) => document.getElementById(`project-${project.id}`)?.getBoundingClientRect());
      const tops = rects.map((rect) => rect?.top ?? Infinity);
      const last = projects.length - 1;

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
      if (rail && items?.length === projects.length) {
        const index = deepestAbove(readingLine);
        const end = index < last ? tops[index + 1] : rects[last]?.bottom ?? Infinity;
        const progress = Math.min(1, Math.max(0, (readingLine - tops[index]) / (end - tops[index])));
        const left = items[index].offsetLeft;
        const right = index < last ? items[index + 1].offsetLeft : left + items[index].offsetWidth;
        rail.scrollLeft = left + (right - left) * progress - rail.clientWidth / 2;
      }

      if (jumpRef.current !== null) return;

      const advanceIndex = deepestAbove(readingLine - HYSTERESIS_PX);
      const retreatIndex = deepestAbove(readingLine + HYSTERESIS_PX);
      // On a tall screen the last project can never reach the reading line, so
      // the foot of the page activates it — with the same deadband on leaving.
      const toBottom = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;

      setActiveId((currentId) => {
        const current = projects.findIndex((project) => project.id === currentId);
        if (toBottom <= (current === last ? HYSTERESIS_PX : ARRIVED_PX)) return projects[last].id;
        return projects[Math.min(Math.max(current, advanceIndex), retreatIndex)].id;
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
      <header className="hero" id="top">
        <div className="hero-text">
          <h1>Lana<br />Bachaliashvili</h1>
          <p className="hero-copy">PR and account manager. Campaigns for UN Women, Radio Free Europe/Radio Liberty and RAVI, and two Young Lions medals in PR.</p>
          <ul className="hero-contact">
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href={`https://${LINKEDIN}`} target="_blank" rel="noopener noreferrer">{LINKEDIN}</a></li>
          </ul>
        </div>
      </header>

      <section className="intro" aria-label="How to read this portfolio">
        <p>Newest work first, back to where it started.</p>
        <p className="muted">Dates marked <sup>~</sup> are placeholders to be confirmed.</p>
      </section>

      <div className="projects">
        {projects.map((project) => (
          <article
            key={project.id}
            id={`project-${project.id}`}
            className={`project ${project.star ? 'is-starred' : ''}`}
            tabIndex={-1}
          >
            <div className="project-meta">
              <p>{project.context}</p>
              <p>{project.period}{project.periodIsEstimated && <sup>~</sup>}</p>
            </div>
            <div className="project-grid">
              <div className="project-image-wrap">
                <img src={assetUrl(project.image)} alt={project.imageAlt} className="project-image" />
                {project.star && <span className="star-mark">Featured</span>}
              </div>
              <div className="project-copy">
                <p className="organisation">{project.organisation}</p>
                <h2>{project.title}</h2>
                <p className="summary">{project.summary}</p>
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
        ))}
      </div>

      <nav className="timeline" aria-label="Project timeline" ref={timelineRef}>
        <div className="timeline-track">
          {projects.map((project, index) => (
            <button
              type="button"
              key={project.id}
              data-timeline-id={project.id}
              className={`timeline-item ${activeId === project.id ? 'is-active' : ''} ${project.star ? 'is-starred' : ''}`}
              onClick={() => jumpTo(project.id)}
              aria-current={activeId === project.id ? 'step' : undefined}
            >
              <span className="timeline-dot" aria-hidden>{project.star ? '✦' : ''}</span>
              <span className="timeline-label">{project.title}</span>
              <span className="timeline-date">{project.period.replace(' · estimated', '')}</span>
              {project.star && <span className="timeline-featured">Featured</span>}
            </button>
          ))}
        </div>
      </nav>
    </main>
  );
}
