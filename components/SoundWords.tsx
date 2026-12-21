'use client';

import { useRef, useState } from 'react';
import { assetUrl } from '@/lib/basePath';

/** Words in running text that play a short clip when clicked. Clicking again
    while it plays stops it; the next click starts from the beginning. */
export default function SoundWords({ words, src }: { words: string; src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    audio.currentTime = 0;
    // Rejected when stopped before it got going, or if the clip cannot load.
    // Either way there is nothing to play, and the words still read as text.
    audio.play().catch(() => setPlaying(false));
  }

  return (
    <>
      <button type="button" className={`sound-words ${playing ? 'is-playing' : ''}`} onClick={toggle} aria-pressed={playing} title="Play sound">
        {words}
        <svg viewBox="0 0 16 20" aria-hidden><path d="M6 16V4l8-2v11" /><ellipse cx="4" cy="16" rx="2.6" ry="2" /><ellipse cx="12" cy="13.2" rx="2.6" ry="2" /></svg>
      </button>
      <audio ref={audioRef} src={assetUrl(src)} preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
    </>
  );
}
