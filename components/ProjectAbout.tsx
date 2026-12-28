'use client';

import { useId, useRef, useState } from 'react';

/** A project's About text. A text of several paragraphs is first shown as a
    preview, run together and cut to the same number of lines for every project,
    so the cards look alike however long the first paragraph is. A Read more
    button opens the whole text in place. Not a scrolling box: one inside the
    scrolling page traps the wheel and a thumb. */
export default function ProjectAbout({ text }: { text: string }) {
  const paragraphs = text.split('\n\n');
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const textId = useId();

  function toggle() {
    setOpen(!open);
    // Closing from far down the text would leave the reader in the next
    // project, so bring the button back into view.
    if (open) requestAnimationFrame(() => buttonRef.current?.scrollIntoView({ block: 'nearest' }));
  }

  if (paragraphs.length === 1) return <p className="summary">{text}</p>;

  return (
    <>
      <div id={textId}>
        {open
          ? paragraphs.map((paragraph) => <p key={paragraph} className="summary">{paragraph}</p>)
          : <p className="summary is-preview">{text.replace(/\n+/g, ' ')}</p>}
      </div>
      <button ref={buttonRef} type="button" className="read-more" aria-expanded={open} aria-controls={textId} onClick={toggle}>
        {open ? 'Show less' : 'Read more'}
      </button>
    </>
  );
}
