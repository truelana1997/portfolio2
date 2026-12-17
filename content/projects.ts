export type ProjectContext = 'Employment' | 'University' | 'Freelance' | 'Competition' | 'Personal';

export type Project = {
  id: string;
  title: string;
  context: ProjectContext;
  organisation: string;
  period: string;
  periodIsEstimated: boolean;
  duration: string;
  star: boolean;
  image: string;
  imageAlt: string;
  /** Further photos, shown after `image` in a gallery that scrolls sideways. */
  gallery?: { src: string; alt: string }[];
  /** Full URL of the campaign film; opens in a new tab from under the photos. */
  video?: string;
  summary: string;
  contribution: string;
  outcome?: string;
  link?: { label: string; href: string };
  /** Published artefacts for this project — case studies, award entries, press. */
  publications?: { label: string; href: string }[];
};

// Dates marked `periodIsEstimated` are placeholders inferred from the prior
// portfolio. Replace them with Lana's confirmed timeline before publishing.
export const projects: Project[] = [
  {
    id: 'tokyo',
    title: 'Tokyo, Japan',
    context: 'Personal',
    organisation: 'Travel',
    period: 'November 2026',
    periodIsEstimated: false,
    duration: 'Personal trip',
    star: false,
    image: '/images/tokyo-shibuya.jpg',
    imageAlt: 'Shibuya shopping district, Tokyo',
    summary: 'A November visit to Tokyo — a pause for new reference points, street-level detail, and a change of pace between projects.',
    contribution: 'Personal travel and visual research.'
  },
  {
    id: 'field-notes',
    title: 'Field Notes — Summer campaign sprint',
    context: 'Freelance',
    organisation: 'Sample freelance entry',
    period: 'August 2026 · sample',
    periodIsEstimated: true,
    duration: '1 month',
    star: false,
    image: '/images/hi-app/hiapp.jpg',
    imageAlt: 'Colourful campaign visual used as a placeholder',
    summary: 'Sample placeholder: a rapid campaign sprint for an independent hospitality brand, defining its launch story and social content direction.',
    contribution: 'Freelance project direction, client workshops, campaign narrative, and a concise launch toolkit.',
    outcome: 'Replace this entry with the confirmed project name, client, media, and outcomes.'
  },
  {
    id: 'un-women',
    title: 'UN Women — Change Has a Female Voice',
    context: 'Employment',
    organisation: 'Leavingstone × UN Women',
    period: '2025 · estimated',
    periodIsEstimated: true,
    duration: 'Campaign',
    star: false,
    image: '/images/un-women/cover.jpg',
    imageAlt: 'UN Women campaign artwork',
    gallery: [
      { src: '/images/un-women/key-visual-en.jpg', alt: 'Campaign key visual in English — archive photographs, handwritten letters, and a drawn hand writing “Change Has a Female Voice”' },
      { src: '/images/un-women/key-visual-ka.jpg', alt: 'Georgian version of the campaign key visual' },
      { src: '/images/un-women/lettering.jpg', alt: 'Alphabets drawn from the handwriting of historical Georgian women and from protest lettering' },
      { src: '/images/un-women/stand-up-tour.jpg', alt: 'Poster for the campaign’s stand-up tour, with a vintage microphone' },
      { src: '/images/un-women/results.jpg', alt: 'Case board setting out the campaign’s insight, idea, execution, and results' },
      { src: '/images/un-women/anthem-gold.jpg', alt: '2025 Gold Anthem Award winner announcement for the campaign' },
      { src: '/images/un-women/kyiv-bronzes.jpg', alt: 'Announcement of three bronzes at the Kyiv International Advertising Festival' },
      { src: '/images/un-women/kyiv-shortlist.jpg', alt: 'The campaign’s full shortlist at the Kyiv International Advertising Festival' }
    ],
    video: 'https://www.youtube.com/watch?v=f8-Nv2RPAPo',
    summary: 'A campaign encouraging women to participate fearlessly in politics by reconnecting leadership with Georgia’s historical female voices.',
    contribution: 'Account Manager — helped shape and deliver a campaign that responded to a rapidly changing political context.',
    outcome: 'Exhibited at the Design Museum London.'
  },
  {
    id: 'liberty',
    title: 'Radio Free Europe / Radio Liberty',
    context: 'Employment',
    organisation: 'Leavingstone × Radio Free Europe/Radio Liberty',
    period: '2025 · estimated',
    periodIsEstimated: true,
    duration: 'Campaign',
    star: false,
    image: '/images/liberty/liberty-cover.jpg',
    imageAlt: 'Radio Liberty campaign visual',
    gallery: [
      { src: '/images/liberty/liberty-2.jpg', alt: 'Film still — a glass of water overlaid with the headline “The glass is full of emptyness”' },
      { src: '/images/liberty/liberty-1.jpg', alt: 'Film still — a tilted glass under the headline “This is not a glass, this is a pipe”' },
      { src: '/images/liberty/liberty-3.jpg', alt: 'Film still — torn newspaper headlines in front of a glass of water' },
      { src: '/images/liberty/glass-drawing.jpg', alt: 'Illustrated frame of a glass on a plinth, titled “Full of emptiness”' },
      { src: '/images/liberty/robot-arm.jpg', alt: 'Robotic camera arm on the studio set' },
      { src: '/images/liberty/dark-room.jpg', alt: 'The film crew watching the glass on monitors in a darkened studio' }
    ],
    video: 'https://www.youtube.com/watch?v=UCOYTSDSiAM',
    summary: 'A minimalist international campaign for unbiased, factual reporting in a complex world.',
    contribution: 'Account Manager — supported a campaign designed for adaptation across 23 countries and 26 languages.',
    outcome: 'Delivered a master film, key visual, and international adaptations.'
  },
  {
    id: 'cannes-young-lions',
    title: 'Cannes Young Lions — One Plate Society',
    context: 'Competition',
    organisation: 'Cannes Young Lions × JOOD Kitchen',
    period: 'June 2024',
    periodIsEstimated: false,
    duration: 'Competition brief',
    star: true,
    image: '/images/cannes/cannes-bronze.jpg',
    imageAlt: 'One Plate Society entry board — orange billboard with a single shared plate, membership letter, and branded meal packaging',
    summary: 'A PR idea for JOOD Kitchen, the Moroccan charity kitchen behind the brief: make corporate social responsibility prestigious. One Plate Society borrows Morocco’s tradition of eating from one shared plate and turns membership into a mark of standing — authorised by the king, earned by supporting those in need.',
    contribution: 'PR strategy and concept, developed to the competition brief under time pressure.',
    outcome: 'Bronze in PR, Cannes Young Lions.',
    publications: [
      { label: 'Bronze in PR — entry (PDF)', href: '/pdfs/cannes-bronze.pdf' }
    ]
  },
  {
    id: 'young-lions-georgia',
    title: 'Young Lions Georgia — Sports That Are Not For Girls',
    context: 'Competition',
    organisation: 'Young Lions Georgia',
    period: 'April 2024',
    periodIsEstimated: false,
    duration: 'Competition brief',
    star: true,
    image: '/images/cannes/cannes-gold.jpg',
    imageAlt: 'Gold entry board — “Sports that are not for girls”, built around judo world medallist Eter Liparteliani',
    summary: 'A PR strategy against gender stereotyping in sport, built on a provocation the facts contradict. Georgian female champions carry the line “sports that are not for girls”, with QR codes on out-of-home media leading to the records that disprove it.',
    contribution: 'PR strategy and concept, including the out-of-home and social amplification plan around the Paris Olympics.',
    outcome: 'Gold in PR, Young Lions Georgia — and the national qualification that led to Cannes.',
    publications: [
      { label: 'Gold in PR — entry (PDF)', href: '/pdfs/cannes-gold.pdf' }
    ]
  },
  {
    id: 'ravi',
    title: 'RAVI Beer — Why Not?',
    context: 'Employment',
    organisation: 'Leavingstone × RAVI',
    period: '2024 · estimated',
    periodIsEstimated: true,
    duration: 'Campaign',
    star: false,
    image: '/images/ravi/ravi-cover.jpg',
    imageAlt: 'RAVI beer campaign artwork',
    gallery: [
      { src: '/images/ravi/poster-cats.jpg', alt: 'RAVI poster of a woman sitting on the floor with her cats' },
      { src: '/images/ravi/metro.jpg', alt: 'RAVI posters along a metro platform as a train arrives' },
      { src: '/images/ravi/board.jpg', alt: 'Presentation board with the full set of RAVI posters' },
      { src: '/images/ravi/lettering.jpg', alt: 'Brush lettering of the slogan beside a character sketch' },
      { src: '/images/ravi/sketches.jpg', alt: 'Eight early poster sketches in black and white' }
    ],
    video: 'https://www.youtube.com/watch?v=l_1N8uWxzOU',
    summary: 'A Gen Z beer campaign built around spontaneity, freedom, self-expression, and the phrase “Why Not?”.',
    contribution: 'Campaign work centred on relatable micro-influencers and authentic community voices.',
    outcome: 'Shortlisted at the AD Black Sea festival.'
  },
  {
    id: 'hi-app',
    title: 'Hi App',
    context: 'Employment',
    organisation: 'TBC Bank',
    period: '2024 · estimated',
    periodIsEstimated: true,
    duration: 'Campaign',
    star: false,
    image: '/images/hi-app/hiapp.jpg',
    imageAlt: 'Hi App campaign visual',
    gallery: [
      { src: '/images/hi-app/hiapp-2.jpg', alt: 'Hi App key visual — three friends on bicycles at night under an illustrated blue fish' },
      { src: '/images/hi-app/hiapp-3.jpg', alt: 'Hi App key visual — a girl at a kitchen table beside an illustrated pink character' },
      { src: '/images/hi-app/hiapp-1.jpg', alt: 'Hi App key visual — two students looking into a shop window' }
    ],
    video: 'https://www.youtube.com/watch?v=bJpoOmqqb7E',
    summary: 'A campaign for a digital banking app made for school students and the Gen Z audience.',
    contribution: 'Contributed to a creative world spanning original music, illustration, video, and out-of-home assets.',
    outcome: 'Master video, four key visuals, and a social-media plan.'
  }
];
