'use client';

import { useEffect, useRef, useState } from 'react';
import { projects } from '@/content/projects';
import { assetUrl } from '@/lib/basePath';

const GAP_LABELS = ['A pause / transition', 'Time between projects', 'A new chapter'];

// How close to the requested position counts as arrived (scrollY is fractional).
const ARRIVED_PX = 2;
// Only a safety net: if the page somehow never reaches the requested position,
// tracking must not stay frozen for the rest of the visit.
const JUMP_ABANDON_MS = 5000;

export default function Portfolio() {
  const [activeId, setActiveId] = useState(projects[0].id);
  const timelineRef = useRef<HTMLElement>(null);
  // A click-to-jump animates the page past every section between here and the
  // target. Left alone, the rail would follow each one in turn — the marker
  // flickers through them, and lands on whichever section the animation
  // happened to stop nearest rather than the one that was clicked. So the rail
  // holds the clicked project until the page actually arrives.
  const jumpTargetRef = useRef<string | null>(null);
  const jumpToYRef = useRef(0);
  const abandonRef = useRef<number | undefined>(undefined);

  const endJump = () => {
    jumpTargetRef.current = null;
    if (abandonRef.current !== undefined) {
      window.clearTimeout(abandonRef.current);
      abandonRef.current = undefined;
    }
  };

  useEffect(() => {
    let frame: number | undefined;

    const updateActiveProject = () => {
      frame = undefined;
      // Measure against the viewport rather than offsetTop: the reading line is
      // just above the middle of the screen, and rects stay correct even after
      // images load and shift the page. Unlike an intersection observer, this
      // works for very tall cards and on short mobile viewports.
      const readingLine = window.innerHeight * 0.38;
      let nextId = projects[0].id;

      for (const project of projects) {
        const section = document.getElementById(`project-${project.id}`);
        if (section && section.getBoundingClientRect().top <= readingLine) nextId = project.id;
        else break;
      }
      setActiveId((currentId) => currentId === nextId ? currentId : nextId);
    };

    const onScroll = () => {
      if (jumpTargetRef.current !== null) {
        // Still travelling towards a clicked project. Hold the marker until the
        // page reaches the position that was asked for — a time-based release
        // would let go early whenever the animation is slow or throttled.
        if (Math.abs(window.scrollY - jumpToYRef.current) <= ARRIVED_PX) endJump();
        return;
      }
      if (frame === undefined) frame = window.requestAnimationFrame(updateActiveProject);
    };

    // A deliberate scroll by the visitor takes precedence over an animation
    // still in flight.
    const onManualScroll = () => {
      if (jumpTargetRef.current !== null) endJump();
    };

    updateActiveProject();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('wheel', onManualScroll, { passive: true });
    window.addEventListener('touchstart', onManualScroll, { passive: true });
    window.addEventListener('keydown', onManualScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', onManualScroll);
      window.removeEventListener('touchstart', onManualScroll);
      window.removeEventListener('keydown', onManualScroll);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      if (abandonRef.current !== undefined) window.clearTimeout(abandonRef.current);
    };
  }, []);

  useEffect(() => {
    const timeline = timelineRef.current;
    const activeButton = timeline?.querySelector<HTMLElement>(`[data-timeline-id="${activeId}"]`);
    if (!timeline || !activeButton) return;

    // Keep the active marker in view on small, horizontally scrollable rails.
    const targetLeft = activeButton.offsetLeft - timeline.clientWidth / 2 + activeButton.clientWidth / 2;
    timeline.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [activeId]);

  function jumpTo(id: string) {
    const section = document.getElementById(`project-${id}`);
    if (!section) return;
    setActiveId(id);

    // Clamp to what the page can actually scroll to, so arrival is reachable
    // for the last projects on the timeline.
    const furthest = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const destination = Math.min(Math.max(0, window.scrollY + section.getBoundingClientRect().top - 16), furthest);
    if (Math.abs(window.scrollY - destination) <= ARRIVED_PX) return;

    jumpTargetRef.current = id;
    jumpToYRef.current = destination;
    if (abandonRef.current !== undefined) window.clearTimeout(abandonRef.current);
    abandonRef.current = window.setTimeout(endJump, JUMP_ABANDON_MS);
    window.scrollTo({ top: destination, behavior: 'smooth' });
  }

  return (
    <main>
      <header className="hero" id="top">
        <p className="eyebrow">Lana Bachaliashvili · Selected work</p>
        <h1>Projects that turn<br /><em>ideas into momentum.</em></h1>
        <p className="hero-copy">A chronological selection of university, professional, and freelance work. Start with what is current and travel back through the projects that made it possible.</p>
      </header>

      <section className="intro" aria-label="How to use this portfolio">
        <p>Each project is a chapter. The timeline follows the real spaces between them too.</p>
        <p className="muted">Dates marked <sup>~</sup> are placeholders to be confirmed.</p>
      </section>

      <div className="projects">
        {projects.map((project, index) => (
          <div className="project-group" key={project.id}>
            <article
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
                  {project.star && <span className="star-mark" aria-label="Star project">✦ Star project</span>}
                </div>
                <div className="project-copy">
                  <p className="organisation">{project.organisation}</p>
                  <h2>{project.title}</h2>
                  <p className="summary">{project.summary}</p>
                  <dl>
                    <div><dt>Contribution</dt><dd>{project.contribution}</dd></div>
                    <div><dt>Duration</dt><dd>{project.duration}</dd></div>
                    {project.outcome && <div><dt>Outcome</dt><dd>{project.outcome}</dd></div>}
                    {project.publications && (
                      <div>
                        <dt>Publications</dt>
                        <dd>
                          <ul className="publications">
                            {project.publications.map((publication) => (
                              <li key={publication.href}>
                                <a href={assetUrl(publication.href)} target="_blank" rel="noopener noreferrer">{publication.label}</a>
                              </li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </div>
            </article>
            {index < projects.length - 1 && <div className="time-gap" aria-label={GAP_LABELS[index % GAP_LABELS.length]}><span>{GAP_LABELS[index % GAP_LABELS.length]}</span></div>}
          </div>
        ))}
      </div>

      <footer className="closing">
        <p className="eyebrow">End of the timeline</p>
        <h2>Let&apos;s make the next chapter.</h2>
        <a href="mailto:lanabachaliashvili@gmail.com">lanabachaliashvili@gmail.com</a>
      </footer>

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
