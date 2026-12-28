'use client';

import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import type { IntroPhoto } from '@/content/introduction';
import { assetUrl } from '@/lib/basePath';

// Every photo keeps its own angle as it moves through the pile, as prints do.
const TILTS = [-1.6, 4, -5, 2.5];

// Dragged less than this is a click; dragged past the second, the photo is let go.
const CLICK_PX = 6;
const THROW_PX = 60;

type Props = { photos: IntroPhoto[]; side: 'left' | 'right' };

/** One photo, or a pile of them. The pile is its own control: drag, swipe or
    click the top photo and it slides aside and back in at the bottom, round and
    round. A hidden button does the same for the keyboard and screen readers. */
export default function PhotoStack({ photos, side }: Props) {
  const count = photos.length;
  const [top, setTop] = useState(0);
  // The photo on its way to the bottom, where it was let go and which way it
  // goes; none until the pile is first used.
  const [leaving, setLeaving] = useState<{ index: number; from: number; direction: 1 | -1 } | null>(null);
  // How far the top photo is being held from its place; null when it isn't.
  const [drag, setDrag] = useState<number | null>(null);
  const startRef = useRef<number | null>(null);
  const isPile = count > 1;

  function next(from = 0) {
    setLeaving({ index: top, from, direction: from < 0 ? -1 : 1 });
    setTop((top + 1) % count);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    startRef.current = event.clientX;
    setDrag(0);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    // The label follows the mouse, moved directly to spare a render.
    const pile = event.currentTarget;
    const rect = pile.getBoundingClientRect();
    pile.style.setProperty('--x', `${event.clientX - rect.left}px`);
    pile.style.setProperty('--y', `${event.clientY - rect.top}px`);
    if (startRef.current !== null) setDrag(event.clientX - startRef.current);
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (startRef.current === null) return;
    const distance = event.clientX - startRef.current;
    release();
    if (Math.abs(distance) < CLICK_PX) next();
    else if (Math.abs(distance) > THROW_PX) next(distance);
  }

  // Also when the browser takes the touch over to scroll the page.
  function release() {
    startRef.current = null;
    setDrag(null);
  }

  const handlers = isPile ? { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: release } : {};

  return (
    <div className={`story-photos is-${side} ${isPile ? 'is-pile' : ''}`}>
      <div className={`story-pile ${drag !== null ? 'is-held' : ''}`} {...handlers}>
        {photos.map((photo, index) => {
          const depth = (index - top + count) % count;
          const tilt = TILTS[index % TILTS.length] * (side === 'left' ? 1 : -1);
          const isLeaving = index === leaving?.index;
          return (
            <img
              key={photo.src}
              src={assetUrl(photo.src)}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              draggable={false}
              aria-hidden={depth > 0}
              className={`${photo.cutout ? 'is-cutout' : ''} ${depth === 0 ? 'is-top' : ''} ${isLeaving ? 'is-leaving' : ''}`}
              style={{
                '--tilt': `${tilt}deg`,
                '--layer': count - depth,
                '--above': count + 1,
                '--drag': `${depth === 0 ? drag ?? 0 : 0}px`,
                ...(isLeaving && { '--from': `${leaving.from}px`, '--direction': leaving.direction }),
              } as CSSProperties}
            />
          );
        })}
        {isPile && <span className="drag-label" aria-hidden>Drag</span>}
      </div>
      {isPile && (
        <>
          <button type="button" className="story-next visually-hidden" onClick={() => next()}>Next photo</button>
          <p className={`story-swipe ${leaving ? 'is-used' : ''}`} aria-hidden>Swipe the photos</p>
          <p className="visually-hidden" role="status">{leaving !== null && `Photo ${top + 1} of ${count}`}</p>
        </>
      )}
    </div>
  );
}
