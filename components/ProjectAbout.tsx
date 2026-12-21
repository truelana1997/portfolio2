'use client';

import { useId, useRef, useState } from 'react';

/** A project's About text. The first paragraph always shows; any more wait
    behind a Read more button, which opens them in place. Not a scrolling box:
    one inside the scrolling page traps the wheel and a thumb. */
export default function ProjectAbout({ text }: { text: string }) {
  const [first, ...rest] = text.split('\n\n');
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const moreId = useId();

  function toggle() {
    setOpen(!open);
    // Closing from far down the text would leave the reader in the next
    // project, so bring the button back into view.
    if (open) requestAnimationFrame(() => buttonRef.current?.scrollIntoView({ block: 'nearest' }));
  }

  return (
    <>
      <p className="summary">{first}</p>
      {rest.length > 0 && (
        <>
          <div id={moreId} hidden={!open}>
            {rest.map((paragraph) => <p key={paragraph} className="summary">{paragraph}</p>)}
          </div>
          <button ref={buttonRef} type="button" className="read-more" aria-expanded={open} aria-controls={moreId} onClick={toggle}>
            {open ? 'Show less' : 'Read more'}
          </button>
        </>
      )}
    </>
  );
}
