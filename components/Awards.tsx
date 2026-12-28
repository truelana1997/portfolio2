import type { Award } from '@/content/projects';

// Drawn in the text's own colour, so the medals follow the page's ink and turn
// to paper in the dark box. Gold carries a star, the others a ring; a shortlist
// is not a medal, so it is an open circle without a ribbon.
const DISC = 'M12 13a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z';
const STAR = 'M12.00 16.20L13.47 19.98L17.52 20.21L14.38 22.77L15.41 26.69L12.00 24.50L8.59 26.69L9.62 22.77L6.48 20.21L10.53 19.98Z';
const RING = 'M12 16a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0 1.6a4.4 4.4 0 1 1 0 8.8 4.4 4.4 0 0 1 0-8.8Z';

function Medal({ level }: { level: Award['level'] }) {
  return (
    <svg viewBox={level === 'Shortlist' ? '0 10 24 24' : '0 0 24 32'} aria-hidden>
      {level === 'Shortlist' ? (
        <circle cx="12" cy="22" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
      ) : (
        <>
          <path d="M4 1h6l3.2 9.6a11.4 11.4 0 0 0-5.6 1.2ZM20 1h-5.4l-1.5 4.4 1.9 5.6a11.4 11.4 0 0 1 1.6.6Z" />
          <path fillRule="evenodd" d={DISC + (level === 'Gold' ? STAR : RING)} />
        </>
      )}
    </svg>
  );
}

/** A project's medals, in a row under its photos. */
export default function Awards({ awards }: { awards: Award[] }) {
  return (
    <ul className="awards" aria-label="Awards">
      {awards.map(({ level, count = 1, event, categories }) => (
        <li key={`${level} ${event}`}>
          <span className="award-medals">
            {Array.from({ length: count }, (_, index) => <Medal key={index} level={level} />)}
          </span>
          <p>
            <strong>{level === 'Shortlist' ? 'Shortlisted' : count > 1 ? `${count} ${level}s` : level}</strong>
            <span>{event}</span>
            {categories && <span className="award-categories">{categories}</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}
