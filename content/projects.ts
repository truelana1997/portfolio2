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
    summary: 'A campaign for a digital banking app made for school students and the Gen Z audience.',
    contribution: 'Contributed to a creative world spanning original music, illustration, video, and out-of-home assets.',
    outcome: 'Master video, four key visuals, and a social-media plan.'
  },
  {
    id: 'stylesync',
    title: 'AI Fashion–Music Curator',
    context: 'University',
    organisation: 'Imperial College London · Design Engineering',
    period: '2022–2023 · estimated',
    periodIsEstimated: true,
    duration: 'Academic project',
    star: false,
    image: '/images/stylesync/stylesync.png',
    imageAlt: 'AI Fashion-Music Curator interface',
    summary: 'An IoT and machine-learning system that connects clothing choices with listening habits to create personalised playlists.',
    contribution: 'Designed a system combining NFC-tagged clothing, a Raspberry Pi sensor, Spotify listening data, and recommendation logic.'
  },
  {
    id: 'astra',
    title: 'ASTRA',
    context: 'University',
    organisation: 'Imperial College London · Design Engineering',
    period: '2020–2021 · estimated',
    periodIsEstimated: true,
    duration: 'Academic project',
    star: false,
    image: '/images/astra/astra.png',
    imageAlt: 'ASTRA holographic arcade',
    summary: 'A compact space-themed arcade using a hologram display to create an engaging physical interaction.',
    contribution: 'Created a playable prototype using a Raspberry Pi, projector, Arduino, ultrasonic sensor, servo, LEDs, and iris mechanism.'
  },
  {
    id: 'stackers',
    title: 'StackeRs',
    context: 'University',
    organisation: 'Imperial College London · Design Engineering',
    period: '2018',
    periodIsEstimated: false,
    duration: 'Academic project',
    star: false,
    image: '/images/bottles/block.png',
    imageAlt: 'StackeRs reusable packaging blocks',
    summary: 'Reusable baby-care packaging that transforms into safe building blocks after use, reducing single-use plastic waste.',
    contribution: 'Led research, CAD modelling, iterative prototyping, sustainable material selection, and a closed-loop collection concept.'
  }
];
