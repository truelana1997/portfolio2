'use client';

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { CSSProperties } from 'react';
import Awards from '@/components/Awards';
import type { Photo, Project } from '@/content/projects';
import { assetUrl } from '@/lib/basePath';

// No scroll events for this long means the gallery has come to rest.
const SETTLE_MS = 150;
// How far off a photo's exact position still counts as resting on it.
const RESTING_PX = 2;
// How far a slide's shape may differ from the frame's and still be trimmed to
// fill it: up to about 6% off each side, which keeps clear of edge lettering.
const TRIM = 0.12;

const ratio = (photo: Photo) => photo.width / photo.height;
const frameRatio = (frame: string) => {
  const [w, h] = frame.split('/').map(Number);
  return w / h;
};

/** The distance from one slide to the next. Not the track's own width: on touch
    screens slides are narrower, so that the next one shows at the edge. */
const slideStep = (track: HTMLElement) => {
  const [first, second] = track.children;
  return second.getBoundingClientRect().left - first.getBoundingClientRect().left;
};

/** The id in a YouTube link, or null for any other link. */
const youTubeId = (url: string) => url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/)?.[1] ?? null;

const subscribeNever = () => () => {};
// False in the static HTML and while hydrating, true from then on.
const useHydrated = () => useSyncExternalStore(subscribeNever, () => true, () => false);

export default function ProjectMedia({ project }: { project: Project }) {
  const photoSlides = (project.photos ?? []).map((slide) => (Array.isArray(slide) ? slide : [slide]));
  const openingFilm = project.videoOpens && project.video ? youTubeId(project.video) : null;
  const laterFilms = (project.films ?? []).map(youTubeId).filter((id): id is string => id !== null);
  // Slides hold photos, or a film by its YouTube id: the film that opens the
  // gallery first, any further films after the photos.
  const slides: (Photo[] | string)[] = [...(openingFilm ? [openingFilm] : []), ...photoSlides, ...laterFilms];
  const isGallery = slides.length > 1;
  const count = slides.length;
  // The film playing, if any. Its player is only loaded once it is asked for,
  // and is taken away again (stopping it) when the gallery moves on.
  const [playing, setPlaying] = useState<string | null>(null);
  const frame = project.frame ?? '4 / 3';
  // The gallery loops: a copy of the last photo sits before the first, and a
  // copy of the first after the last (then one of the second, which shows at the
  // edge beside it on touch screens). Coming to rest on a copy moves the track,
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
    if (loops && track) track.scrollTo({ left: slideStep(track), behavior: 'instant' });
  }, [loops]);

  useEffect(() => () => window.clearTimeout(settleTimer.current), []);

  /** If the gallery is heading for a copy, carry on from the real photo. */
  function leaveCopy(track: HTMLElement) {
    const shift = targetRef.current > count ? -count : targetRef.current < 1 ? count : 0;
    if (shift === 0) return;
    targetRef.current += shift;
    track.scrollTo({ left: track.scrollLeft + shift * slideStep(track), behavior: 'instant' });
  }

  function settle() {
    const track = trackRef.current;
    if (!track) return;
    const width = slideStep(track);
    const slide = Math.round(track.scrollLeft / width);
    // A finger holding the track part-way: more scrolling will follow.
    if (Math.abs(track.scrollLeft - slide * width) > RESTING_PX) return;
    targetRef.current = slide;
    leaveCopy(track);
  }

  function onScroll() {
    const track = trackRef.current;
    if (!track || !loops) return;
    const slide = Math.round(track.scrollLeft / slideStep(track));
    const shown = (slide - 1 + count) % count;
    setIndex(shown);
    if (filmOf(slides[shown]) !== playing) setPlaying(null);
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(settle, SETTLE_MS);
  }

  function step(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track || !loops) return;
    leaveCopy(track);
    targetRef.current += direction;
    // Smoothness comes from CSS, which also honours reduced motion.
    track.scrollTo({ left: targetRef.current * slideStep(track) });
  }

  // The film a slide holds, by YouTube id or clip path, if any.
  function filmOf(slide: Photo[] | string) {
    return typeof slide === 'string' ? slide : slide.find((photo) => photo.clip)?.clip ?? null;
  }

  const playButton = (film: string) => (
    <button type="button" className="film-play" onClick={() => setPlaying(film)} aria-label={`Play the film — ${project.title}`}>
      <svg viewBox="0 0 24 24" aria-hidden><path d="M8 5v14l11-7z" /></svg>
      Play film
    </button>
  );

  // A slide close to the frame's shape fills it, its photos side by side and
  // trimmed a little. One too far off is shown whole on a blurred, enlarged
  // copy of itself, so it leaves no empty bars either.
  const renderSlide = (photos: Photo[], lazy: boolean, copy = false) => {
    const loading = lazy ? 'lazy' : undefined;
    const alt = (photo: Photo) => (copy ? '' : photo.alt);
    const shape = photos.reduce((sum, photo) => sum + ratio(photo), 0) / frameRatio(frame);
    const fills = photos.some((photo) => photo.crop) || Math.abs(shape - 1) <= TRIM;
    const clip = copy ? null : filmOf(photos);
    // A photo with a clip is its poster until the clip is asked for, then the
    // clip itself, in the same place. Copies only ever show the poster.
    const still = (photo: Photo, style?: CSSProperties) =>
      !copy && photo.clip && playing === photo.clip ? (
        <video key={photo.src} className="project-image" style={style} src={assetUrl(photo.clip)} poster={assetUrl(photo.src)} controls autoPlay playsInline aria-label={photo.alt} />
      ) : (
        <img key={photo.src} src={assetUrl(photo.src)} alt={alt(photo)} className="project-image" style={style} loading={loading} />
      );
    return (
      <div key={copy ? undefined : photos[0].src} className={`gallery-slide ${fills ? 'is-filled' : ''}`} aria-hidden={copy || undefined}>
        {fills ? (
          // Side by side, each by its own width; a clip keeps its play button
          // over its own half.
          photos.map((photo) =>
            !copy && photo.clip ? (
              <div key={photo.src} className="clip-cell" style={{ flexGrow: ratio(photo) }}>
                {still(photo)}
                {playing !== photo.clip && playButton(photo.clip)}
              </div>
            ) : (
              still(photo, { flexGrow: ratio(photo) })
            ),
          )
        ) : (
          <>
            <img src={assetUrl(photos[0].src)} alt="" aria-hidden className="gallery-fill" loading={loading} />
            {photos.map((photo) => still(photo))}
            {clip && playing !== clip && playButton(clip)}
          </>
        )}
      </div>
    );
  };
  // A film's slide: its poster with a play button, then the player itself.
  // The copies at the ends of the loop only ever show the poster.
  const renderFilm = (filmId: string, copy = false) => (
    <div key={copy ? undefined : filmId} className="gallery-slide is-film" aria-hidden={copy || undefined}>
      {playing === filmId && !copy ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${filmId}?autoplay=1&rel=0`}
          title={`${project.title} — film`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <>
          {filmId === openingFilm && project.filmPoster ? (
            <>
              <img src={assetUrl(project.filmPoster)} alt="" aria-hidden className="gallery-fill" />
              <img src={assetUrl(project.filmPoster)} alt="" className="project-image is-whole" />
            </>
          ) : (
            <img src={`https://i.ytimg.com/vi/${filmId}/maxresdefault.jpg`} alt="" className="project-image" loading={copy ? 'lazy' : undefined} />
          )}
          {!copy && playButton(filmId)}
        </>
      )}
    </div>
  );
  const copyOf = (slide: Photo[] | string) => (typeof slide === 'string' ? renderFilm(slide, true) : renderSlide(slide, true, true));

  const images = isGallery
    ? slides.map((slide, position) => (typeof slide === 'string' ? renderFilm(slide) : renderSlide(slide, position > 0)))
    : photoSlides.flat().map((photo) => <img key={photo.src} src={assetUrl(photo.src)} alt={photo.alt} className="project-image" />);

  return (
    <div className="project-media">
      <div className={`project-image-wrap ${isGallery ? 'is-gallery' : ''} ${playing ? 'is-playing' : ''}`} style={isGallery ? ({ '--frame': frame } as CSSProperties) : undefined}>
        {isGallery ? (
          <>
            <div className="gallery-track" ref={trackRef} onScroll={onScroll} tabIndex={0} role="group" aria-label={`${project.title} — photos`}>
              {loops && copyOf(slides[count - 1])}
              {images}
              {loops && copyOf(slides[0])}
              {loops && copyOf(slides[1])}
            </div>
            <button type="button" className="gallery-arrow is-previous" onClick={() => step(-1)} aria-label="Previous photo">
              <svg viewBox="0 0 24 24" aria-hidden><path d="M20 12H4M11 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" className="gallery-arrow is-next" onClick={() => step(1)} aria-label="Next photo">
              <svg viewBox="0 0 24 24" aria-hidden><path d="M4 12h16M13 5l7 7-7 7" /></svg>
            </button>
          </>
        ) : slides.length ? images : <p className="photos-to-come">Photos to come</p>}
        {project.star && <span className="star-mark">Featured</span>}
      </div>
      {(isGallery || project.video) && (
        <div className="media-footer">
          {isGallery && <p className="gallery-count">{index + 1} / {count}{index === 0 && <span className="swipe-hint" aria-hidden>Swipe →</span>}</p>}
          {project.video && !openingFilm && (
            <a className="video-button" href={project.video} target="_blank" rel="noopener noreferrer" aria-label={`Watch video — ${project.title} (opens in a new tab)`}>Watch video</a>
          )}
        </div>
      )}
      {project.awards && <Awards awards={project.awards} />}
    </div>
  );
}
