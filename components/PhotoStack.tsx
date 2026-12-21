'use client';

import { useState, type CSSProperties } from 'react';
import type { IntroPhoto } from '@/content/introduction';
import { assetUrl } from '@/lib/basePath';

// Every photo keeps its own angle as it moves through the pile, as prints do.
const TILTS = [-1.6, 4, -5, 2.5];

type Props = { photos: IntroPhoto[]; side: 'left' | 'right' };

/** One photo, or a pile of them. The arrow under a pile (or a click on it)
    slides the top photo aside and back in at the bottom, round and round. */
export default function PhotoStack({ photos, side }: Props) {
  const count = photos.length;
  const [top, setTop] = useState(0);
  // The photo on its way to the bottom; none until the pile is first used.
  const [leaving, setLeaving] = useState<number | null>(null);
  const isPile = count > 1;

  function next() {
    setLeaving(top);
    setTop((top + 1) % count);
  }

  return (
    <div className={`story-photos is-${side} ${isPile ? 'is-pile' : ''}`}>
      <div className="story-pile" onClick={isPile ? next : undefined}>
        {photos.map((photo, index) => {
          const depth = (index - top + count) % count;
          const tilt = TILTS[index % TILTS.length] * (side === 'left' ? 1 : -1);
          return (
            <img
              key={photo.src}
              src={assetUrl(photo.src)}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              aria-hidden={depth > 0}
              className={`${photo.cutout ? 'is-cutout' : ''} ${index === leaving ? 'is-leaving' : ''}`}
              style={{ '--tilt': `${tilt}deg`, '--layer': count - depth, '--above': count + 1 } as CSSProperties}
            />
          );
        })}
      </div>
      {isPile && (
        <>
          <button type="button" className="story-next" onClick={next} aria-label="Next photo">
            <svg viewBox="0 0 64 32" aria-hidden><path d="M4 19c9-8 17 5 27-2 8-5 15-3 27-1M47 6c3 5 7 8 12 10-5 2-9 5-13 11" /></svg>
          </button>
          <p className="visually-hidden" role="status">{leaving !== null && `Photo ${top + 1} of ${count}`}</p>
        </>
      )}
    </div>
  );
}
