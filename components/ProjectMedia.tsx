'use client';

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { Project } from '@/content/projects';
import { assetUrl } from '@/lib/basePath';

// No scroll events for this long means the gallery has come to rest.
const SETTLE_MS = 150;
// How far off a photo's exact position still counts as resting on it.
const RESTING_PX = 2;

const subscribeNever = () => () => {};
// False in the static HTML and while hydrating, true from then on.
const useHydrated = () => useSyncExternalStore(subscribeNever, () => true, () => false);

export default function ProjectMedia({ project }: { project: Project }) {
  const photos = [{ src: project.image, alt: project.imageAlt }, ...(project.gallery ?? [])];
  const isGallery = photos.length > 1;
  const count = photos.length;
  // The gallery loops: a copy of the last photo sits before the first, and a
  // copy of the first after the last. Coming to rest on a copy moves the track,
  // unseen, to the real photo. The copies wait for hydration, because until the
  // track can be moved past the leading one it would show the wrong photo.
  const loops = useHydrated() && isGallery;

  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  // The slide (copies included) the gallery is heading for. Kept apart from
  // `index`, which follows the scroll position, so quick repeated clicks count
  // from the photo already asked for and not from whichever is sliding past.
  const targetRef = useRef(1);
  const settleTimer = useRef<number | undefined>(undefined);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (loops && track) track.scrollTo({ left: track.clientWidth, behavior: 'instant' });
  }, [loops]);

  useEffect(() => () => window.clearTimeout(settleTimer.current), []);

  /** If the gallery is heading for a copy, carry on from the real photo. */
  function leaveCopy(track: HTMLElement) {
    const shift = targetRef.current > count ? -count : targetRef.current < 1 ? count : 0;
    if (shift === 0) return;
    targetRef.current += shift;
    track.scrollTo({ left: track.scrollLeft + shift * track.clientWidth, behavior: 'instant' });
  }

  function settle() {
    const track = trackRef.current;
    if (!track) return;
    const slide = Math.round(track.scrollLeft / track.clientWidth);
    // A finger holding the track part-way: more scrolling will follow.
    if (Math.abs(track.scrollLeft - slide * track.clientWidth) > RESTING_PX) return;
    targetRef.current = slide;
    leaveCopy(track);
  }

  function onScroll() {
    const track = trackRef.current;
    if (!track || !loops) return;
    const slide = Math.round(track.scrollLeft / track.clientWidth);
    setIndex((slide - 1 + count) % count);
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(settle, SETTLE_MS);
  }

  function step(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track || !loops) return;
    leaveCopy(track);
    targetRef.current += direction;
    // Smoothness comes from CSS, which also honours reduced motion.
    track.scrollTo({ left: targetRef.current * track.clientWidth });
  }

  const copyOf = (photo: { src: string }) => (
    <img src={assetUrl(photo.src)} alt="" aria-hidden className="project-image" loading="lazy" />
  );

  const images = photos.map((photo, position) => (
    <img
      key={photo.src}
      src={assetUrl(photo.src)}
      alt={photo.alt}
      className="project-image"
      loading={position > 0 ? 'lazy' : undefined}
    />
  ));

  return (
    <div className="project-media">
      <div className={`project-image-wrap ${isGallery ? 'is-gallery' : ''}`}>
        {isGallery ? (
          <>
            <div className="gallery-track" ref={trackRef} onScroll={onScroll} tabIndex={0} role="group" aria-label={`${project.title} — photos`}>
              {loops && copyOf(photos[count - 1])}
              {images}
              {loops && copyOf(photos[0])}
            </div>
            <button type="button" className="gallery-arrow is-previous" onClick={() => step(-1)} aria-label="Previous photo">
              <svg viewBox="0 0 24 24" aria-hidden><path d="M20 12H4M11 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" className="gallery-arrow is-next" onClick={() => step(1)} aria-label="Next photo">
              <svg viewBox="0 0 24 24" aria-hidden><path d="M4 12h16M13 5l7 7-7 7" /></svg>
            </button>
          </>
        ) : images}
        {project.star && <span className="star-mark">Featured</span>}
      </div>
      {(isGallery || project.video) && (
        <div className="media-footer">
          {isGallery && <p className="gallery-count">{index + 1} / {count}</p>}
          {project.video && (
            <a className="video-button" href={project.video} target="_blank" rel="noopener noreferrer" aria-label={`Watch video — ${project.title} (opens in a new tab)`}>Watch video</a>
          )}
        </div>
      )}
    </div>
  );
}
