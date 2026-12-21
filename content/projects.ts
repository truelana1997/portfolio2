export type ProjectContext = 'Creative Agency' | 'University' | 'Freelance' | 'Competition' | 'Personal';

/** `width` and `height` give the photo's shape. `crop`: nothing that matters
    lies near its edges, so it may be trimmed as far as it takes to fill a frame. */
export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  crop?: boolean;
  /** A short film of our own (an mp4 in public/videos) that this photo is the
      poster of. Its slide gets a Play film button, and plays it in place. */
  clip?: string;
};

export type Project = {
  id: string;
  title: string;
  context: ProjectContext;
  /** Shown as Agency and Client on the card; left out when not known. */
  agency?: string;
  client?: string;
  period: string;
  periodIsEstimated: boolean;
  duration: string;
  star: boolean;
  /** A medal, shown as a label in the Young Lions box. */
  award?: string;
  /** The cover first. More than one makes a gallery that scrolls sideways; two
      in brackets share one slide, side by side. Without photos the card holds a
      frame saying photos are to come. */
  photos?: (Photo | [Photo, Photo])[];
  /** The gallery frame's shape, as a CSS aspect ratio; 4 / 3 if left out. Pick
      the shape most slides share: a slide close to it fills the frame, trimmed a
      little at its edges, and one far off is shown whole on a blur of itself. */
  frame?: string;
  /** Full URL of the campaign film; opens in a new tab from under the photos. */
  video?: string;
  /** The film (a YouTube link) opens the gallery instead: its first slide shows
      the film's poster, and a click plays it there. */
  videoOpens?: boolean;
  /** A still for the opening film, in place of YouTube's thumbnail: for a film
      not in 16:9, whose thumbnail carries black bars. Shown whole. */
  filmPoster?: string;
  /** Further films (YouTube links), each a slide after the photos. */
  films?: string[];
  /** Shown under About. A blank line starts a new paragraph; a single line
      break starts a new line within one, as in a list. */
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
    id: 'shake',
    title: 'Collect Your Moments with Shake',
    context: 'Freelance',
    agency: 'Starcom Georgia',
    client: 'Shake.ge – RTD',
    period: '2026',
    periodIsEstimated: false,
    duration: 'Campaign',
    star: false,
    photos: [
      [
        { src: '/images/shake/partner-in-crime.jpg', alt: 'Campaign poster: a young man smiles as two Shake bottles clink in front of him, with the handwritten line “Shake Your Partner in Crime, Summer 2026”', width: 796, height: 1000 },
        { src: '/images/shake/sunglasses.jpg', alt: 'Campaign poster: a young man in sunglasses and a bucket hat pulls a face, holding a Shake bottle, under a handwritten Georgian caption', width: 819, height: 1000 }
      ],
      [
        { src: '/images/shake/mountain-lake.jpg', alt: 'Campaign poster: a curly-haired young man smiles beside a mountain lake, under a handwritten Georgian caption', width: 801, height: 1000 },
        { src: '/images/shake/sunset.jpg', alt: 'Campaign poster: friends watch the sun set over the hills, under a handwritten Georgian caption', width: 816, height: 1000 }
      ],
      [
        { src: '/images/shake/playground.jpg', alt: 'Campaign poster: two young women on a playground roundabout at night, under a handwritten Georgian caption', width: 806, height: 1000 },
        { src: '/images/shake/film-lab-duo.jpg', alt: 'Shake × Magnolia Film Lab announcement: a Shake bottle and a disposable Kodak camera by a pool, “Summer officially has a new duo”', width: 868, height: 1000 }
      ],
      [
        { src: '/images/shake/instagram-grid-1.jpg', alt: 'Nine posts from Shake’s Instagram: film photos with handwritten captions, and the exhibition of the best shots', width: 751, height: 1000 },
        { src: '/images/shake/instagram-grid-2.jpg', alt: 'Nine more posts from Shake’s Instagram: picnics, the disposable-camera giveaway, and the “Real Moments with Shake” poster', width: 752, height: 1000 }
      ]
    ],
    frame: '8 / 5',
    summary: 'The goal was to build Shake into a love mark among Gen Z and Millennials. We decided to change how people see drinking: not as a way to escape everyday life, but as something that can complement the moments we enjoy. Whether it’s a rooftop evening, a picnic, or a drink with colleagues after work, it’s about enjoying the moment, not the drinking itself.\n\nTo bring our strategy to life, we gave people a Shake and a disposable camera to capture raw, unfiltered moments. An influencer took to the streets of Tbilisi and distributed 100 cameras, generating content for our social media channels while inviting people to join the campaign. But the real magic happened beyond the initial activation: the community sent us over 1,000 photos.\n\nPeople took over our social media channels to share their summer moments. Every photo reminded us to slow down and enjoy what is happening right now. We didn’t stop there. We selected the 50 best shots and turned them into an exhibition, bringing the community together to celebrate the moments they had captured.',
    contribution: 'Creative leads and strategy: Lana Bachaliashvili, Nino Totladze.'
  },
  {
    id: 'field-notes',
    title: 'Field Notes — Summer campaign sprint',
    context: 'Freelance',
    client: 'Sample client',
    period: 'August 2026 · sample',
    periodIsEstimated: true,
    duration: '1 month',
    star: false,
    photos: [
      { src: '/images/hi-app/hiapp.jpg', alt: 'Colourful campaign visual used as a placeholder', width: 1540, height: 1080 }
    ],
    summary: 'Sample placeholder: a rapid campaign sprint for an independent hospitality brand, defining its launch story and social content direction.',
    contribution: 'Freelance project direction, client workshops, campaign narrative, and a concise launch toolkit.',
    outcome: 'Replace this entry with the confirmed project name, client, media, and outcomes.'
  },
  {
    id: 'un-women',
    title: 'UN Women — Change Has a Female Voice',
    context: 'Creative Agency',
    agency: 'Leavingstone',
    client: 'UN Women',
    period: '2025 · estimated',
    periodIsEstimated: true,
    duration: 'Campaign',
    star: false,
    photos: [
      [
        { src: '/images/un-women/cover.jpg', alt: 'UN Women campaign artwork', width: 1080, height: 1080 },
        { src: '/images/un-women/anthem-gold.jpg', alt: '2025 Gold Anthem Award winner announcement for the campaign', width: 1080, height: 1350 }
      ],
      { src: '/images/un-women/key-visual-en.jpg', alt: 'Campaign key visual in English — archive photographs, handwritten letters, and a drawn hand writing “Change Has a Female Voice”', width: 1800, height: 1012 },
      { src: '/images/un-women/key-visual-ka.jpg', alt: 'Georgian version of the campaign key visual', width: 1800, height: 1012 },
      { src: '/images/un-women/lettering.jpg', alt: 'Alphabets drawn from the handwriting of historical Georgian women and from protest lettering', width: 1800, height: 916 },
      { src: '/images/un-women/stand-up-tour.jpg', alt: 'Poster for the campaign’s stand-up tour, with a vintage microphone', width: 750, height: 376 },
      { src: '/images/un-women/results.jpg', alt: 'Case board setting out the campaign’s insight, idea, execution, and results', width: 1800, height: 1276 },
      [
        { src: '/images/un-women/kyiv-bronzes.jpg', alt: 'Announcement of three bronzes at the Kyiv International Advertising Festival', width: 1340, height: 1340 },
        { src: '/images/un-women/kyiv-shortlist.jpg', alt: 'The campaign’s full shortlist at the Kyiv International Advertising Festival', width: 1800, height: 1800 }
      ]
    ],
    frame: '19 / 10',
    video: 'https://www.youtube.com/watch?v=f8-Nv2RPAPo',
    videoOpens: true,
    summary:
      '“Change Has a Female Voice” was the most challenging project for me. Let’s start from the beginning. The agency received the brief about women in politics. The campaign aimed to empower women to fearlessly participate in politics by reminding them that leadership is part of their DNA. Even in the 12th century, Georgia had a powerful ruler, Tamar, along with many other influential female leaders whose stories are preserved in historical archives. Many of these narratives were suppressed during the Soviet period. Our idea was to resurface these stories and bring them back into the public conversation.\n\n' +
      'While we were working on this project, protests erupted against the authoritarian government. Naturally, this became a moment to rethink the campaign. The context had become far more challenging. However, women were and continue to be playing a significant role in the movement. We decided to encourage them and highlight their strength and leadership.\n\n' +
      'Deliverables:\n' +
      '– Strategy\n' +
      '– Creative Concept\n' +
      '– Qualitative research (focus groups)\n' +
      '– Social media assets\n' +
      '– Influencers\n' +
      '– Event activations (Stand-ups)\n' +
      '– Media Plan\n\n' +
      'The work involved researching documents and archival materials, resulting in a brilliant creative solution from the art director: using the calligraphy of these female leaders as the primary typographic design, which was supported by the entire team and the client.',
    contribution: 'Account Manager — helped shape and deliver a campaign that responded to a rapidly changing political context.',
    outcome: 'Exhibited at the Design Museum London.'
  },
  {
    id: 'liberty',
    title: 'Radio Free Europe / Radio Liberty',
    context: 'Creative Agency',
    agency: 'Leavingstone',
    client: 'Radio Free Europe/Radio Liberty',
    period: '2025 · estimated',
    periodIsEstimated: true,
    duration: 'Campaign',
    star: false,
    photos: [
      [
        { src: '/images/liberty/liberty-cover.jpg', alt: 'Radio Liberty campaign visual', width: 1398, height: 1404 },
        { src: '/images/liberty/robot-arm.jpg', alt: 'Robotic camera arm on the studio set', width: 1252, height: 1664 }
      ],
      { src: '/images/liberty/liberty-2.jpg', alt: 'Film still — a glass of water overlaid with the headline “The glass is full of emptyness”', width: 1590, height: 890 },
      { src: '/images/liberty/liberty-1.jpg', alt: 'Film still — a tilted glass under the headline “This is not a glass, this is a pipe”', width: 1594, height: 832 },
      { src: '/images/liberty/liberty-3.jpg', alt: 'Film still — torn newspaper headlines in front of a glass of water', width: 1570, height: 808 },
      { src: '/images/liberty/glass-drawing.jpg', alt: 'Illustrated frame of a glass on a plinth, titled “Full of emptiness”', width: 1342, height: 760 },
      { src: '/images/liberty/dark-room.jpg', alt: 'The film crew watching the glass on monitors in a darkened studio', width: 1800, height: 1350, crop: true }
    ],
    frame: '16 / 9',
    video: 'https://www.youtube.com/watch?v=UCOYTSDSiAM',
    videoOpens: true,
    summary:
      'Radio Free Europe/Radio Liberty is an American state-funded media organization broadcasting news and analyses in 24 countries. The goal of the campaign was to communicate that Radio Liberty provides unbiased, factual reporting without being too complicated. The challenge was to create a video minimal in design and impactful in narrative. However, the biggest challenge was the scale of the project, developing a campaign for 23 countries.\n\n' +
      '“Clear Facts in a Complex World”\n\n' +
      'Deliverables:\n' +
      '– Creative Concept\n' +
      '– Main Video: A 30-60 second video.\n' +
      '– Key Visual: A striking, minimalist visual that can stand alone in print and digital advertising.\n' +
      '– Adapted Videos: The main video should be adapted for 23 countries and 26 languages.\n\n' +
      'The highlight of the project was working with the camera-robot on the set.',
    contribution: 'Account Manager — supported a campaign designed for adaptation across 23 countries and 26 languages.',
    outcome: 'Delivered a master film, key visual, and international adaptations.'
  },
  {
    id: 'zedazeni-uefa',
    title: 'Zedazeni × UEFA 2024 — Georgia’s official cheering beer',
    context: 'Creative Agency',
    agency: 'Leavingstone',
    client: 'Zedazeni',
    period: 'June 2024',
    periodIsEstimated: false,
    duration: 'Campaign',
    star: false,
    photos: [
      [
        { src: '/images/zedazeni/bottle-lineup.jpg', alt: 'Five Zedazeni bottles in the limited-edition label — a Georgian flag, each with its own football chant', width: 1400, height: 1400 },
        { src: '/images/zedazeni/cheers.jpg', alt: 'Two limited-edition bottles raised against a blue summer sky', width: 960, height: 1280 }
      ],
      [
        { src: '/images/zedazeni/label-closeup.jpg', alt: 'Close-up of a chilled bottle and its flag label', width: 1400, height: 1400 },
        { src: '/images/zedazeni/spot-poster.jpg', alt: 'Animated spot — a chilled bottle turns, then the campaign line and the Zedazeni eagle on red', width: 960, height: 960, clip: '/videos/zedazeni-spot.mp4' }
      ],
      { src: '/images/zedazeni/led-truck.jpg', alt: 'A truck with a glowing pink LED screen carrying the campaign line at night', width: 1600, height: 900 }
    ],
    frame: '19 / 10',
    video: 'https://www.youtube.com/watch?v=IXODKyhNn5g',
    videoOpens: true,
    films: ['https://www.youtube.com/watch?v=WZywtRg5tAA'],
    summary:
      'The brief: turn a beer brand into the nation’s official way of cheering during UEFA 2024, in the few weeks before kickoff.\n\n' +
      'What I did: led the limited-edition packaging design from concept to shelf, then built the PR campaign around it so the launch felt like part of the football moment, not an ad bolted onto it.\n\n' +
      'The deliverable: a limited-edition bottle design plus an integrated PR campaign, timed to land alongside Georgia’s UEFA 2024 run.',
    contribution: 'Directed the limited-edition packaging launch for Zedazeni as Georgia’s official UEFA 2024 cheering beer, paired with an integrated PR campaign that rode the national football moment.'
  },
  {
    id: 'gwp',
    title: 'GWP — Every Drop is Precious',
    context: 'Creative Agency',
    client: 'Georgian Water and Power',
    period: 'May 2024',
    periodIsEstimated: false,
    duration: 'Campaign',
    star: false,
    photos: [
      { src: '/images/gwp/key-visual.jpg', alt: 'Key visual — drinking water’s journey from a mountain source through filtration and a lab to a tap, beside a large water drop', width: 1800, height: 949 },
      [
        { src: '/images/gwp/source.jpg', alt: 'Post on extracting water — a snowy mountain source feeding a pipe', width: 1400, height: 1400 },
        { src: '/images/gwp/filtration.jpg', alt: 'Post on collecting and filtering water — concrete basins and filter beds', width: 1400, height: 1400 }
      ],
      [
        { src: '/images/gwp/quality-control.jpg', alt: 'Post on drinking-water quality control — flasks and test tubes on a lab bench', width: 1400, height: 1400 },
        { src: '/images/gwp/distribution.jpg', alt: 'Post on distribution to consumers — a copper tap filling a glass', width: 1400, height: 1400 }
      ]
    ],
    frame: '19 / 10',
    video: 'https://www.youtube.com/watch?v=ofoVXcdb6co',
    videoOpens: true,
    filmPoster: '/images/gwp/film-poster.jpg',
    summary:
      'The goal: increase awareness about water consumption in Georgian society.\n\n' +
      'The campaign follows drinking water on its way to the tap — from the mountain source, through collection and filtration, to quality control in the lab and distribution to homes — under the line “Getting drinking water takes a lot of work”.',
    contribution: 'Campaign to raise awareness of water consumption.'
  },
  {
    id: 'ravi',
    title: 'RAVI Beer — Why Not?',
    context: 'Creative Agency',
    agency: 'Leavingstone',
    client: 'RAVI',
    period: '2024 · estimated',
    periodIsEstimated: true,
    duration: 'Campaign',
    star: false,
    photos: [
      { src: '/images/ravi/metro.jpg', alt: 'RAVI posters along a metro platform as a train arrives', width: 768, height: 404 },
      { src: '/images/ravi/board.jpg', alt: 'Presentation board with the full set of RAVI posters', width: 1800, height: 1800 },
      { src: '/images/ravi/lettering.jpg', alt: 'Brush lettering of the slogan beside a character sketch', width: 1566, height: 880 },
      { src: '/images/ravi/sketches.jpg', alt: 'Eight early poster sketches in black and white', width: 768, height: 430 }
    ],
    frame: '16 / 9',
    video: 'https://www.youtube.com/watch?v=l_1N8uWxzOU',
    videoOpens: true,
    summary:
      'RAVI beer was created to speak directly to Gen Z in Georgia. The name itself translates to “Dunno”, a word you constantly hear from Gen Z. Paired with the slogan “Why Not?”, it became the perfect duo to express spontaneity, freedom, and self-expression. The Goal - to make Gen Z feel seen, heard, and supported through a beer brand that speaks their language.\n\n' +
      'Instead of big names, we chose micro-influencers: niche voices within Gen Z communities who felt authentic and relatable due to their lifestyle. For instance, Sophya is a cat mom. She adopted more than ten cats. She is a genuinely good person. Even though it is hard for older people to understand why we prefer to have pets and raise them as kids. And with this phrase, “First, I’ll raise them” - “Why Not?”, we make a statement.\n\n' +
      'The response exceeded expectations. At one point, it became almost impossible to find RAVI in stores. All this effort was culminated in a reward - shortlist at the AD Black Sea festival.',
    contribution: 'Campaign work centred on relatable micro-influencers and authentic community voices.',
    outcome: 'Shortlisted at the AD Black Sea festival.'
  },
  {
    id: 'hi-app',
    title: 'Hi App',
    context: 'Creative Agency',
    client: 'TBC Bank',
    period: '2024 · estimated',
    periodIsEstimated: true,
    duration: 'Campaign',
    star: false,
    photos: [
      { src: '/images/hi-app/hiapp.jpg', alt: 'Hi App campaign visual', width: 1540, height: 1080 },
      { src: '/images/hi-app/hiapp-2.jpg', alt: 'Hi App key visual — three friends on bicycles at night under an illustrated blue fish', width: 1382, height: 690 },
      { src: '/images/hi-app/hiapp-3.jpg', alt: 'Hi App key visual — a girl at a kitchen table beside an illustrated pink character', width: 1382, height: 774 },
      { src: '/images/hi-app/hiapp-1.jpg', alt: 'Hi App key visual — two students looking into a shop window', width: 1384, height: 678 }
    ],
    frame: '19 / 10',
    video: 'https://www.youtube.com/watch?v=bJpoOmqqb7E',
    videoOpens: true,
    summary:
      'Hi App is a digital banking application by TBC Bank created specifically for school students and the Gen Z audience. The goal of the campaign was to introduce Hi App as a banking experience that feels relevant, creative, and easy to connect with for a younger generation. The challenge was to create a campaign that could speak authentically to Gen Z while balancing entertainment with clear communication.\n\n' +
      'To bring the world of Hi App to life, we collaborated with talented artists who created original music and custom illustrations for the campaign.\n\n' +
      'Deliverables:\n' +
      '– Creative Concept\n' +
      '– Master Video\n' +
      '– Four Key Visuals for OOH\n' +
      '– Social Media Plan\n\n' +
      'The highlight of the project was the post-production process. It was the most challenging stage, bringing together animation, illustration, and music to create a cool visual world for the campaign.',
    contribution: 'Contributed to a creative world spanning original music, illustration, video, and out-of-home assets.',
    outcome: 'Master video, four key visuals, and a social-media plan.'
  }
];

// The two Young Lions competitions sit apart from the projects, in one box of
// their own after them, oldest first: gold at the national round sent Lana to
// Cannes. The timeline rail gives them a single stop.
export const youngLions: Project[] = [
  {
    id: 'young-lions-georgia',
    title: 'Young Lions Georgia — Sports That Are Not For Girls',
    context: 'Competition',
    period: 'April 2024',
    periodIsEstimated: false,
    duration: 'Competition brief',
    star: true,
    award: 'Gold in PR',
    photos: [
      { src: '/images/cannes/cannes-gold.jpg', alt: 'Gold entry board — “Sports that are not for girls”, built around judo world medallist Eter Liparteliani', width: 1400, height: 990 }
    ],
    summary: 'A PR strategy against gender stereotyping in sport, built on a provocation the facts contradict. Georgian female champions carry the line “sports that are not for girls”, with QR codes on out-of-home media leading to the records that disprove it.',
    contribution: 'PR strategy and concept, including the out-of-home and social amplification plan around the Paris Olympics.',
    outcome: 'Gold in PR, Young Lions Georgia — and the national qualification that led to Cannes.',
    publications: [
      { label: 'Gold in PR — entry (PDF)', href: '/pdfs/cannes-gold.pdf' }
    ]
  },
  {
    id: 'cannes-young-lions',
    title: 'Cannes Young Lions — One Plate Society',
    context: 'Competition',
    client: 'JOOD Kitchen',
    period: 'June 2024',
    periodIsEstimated: false,
    duration: 'Competition brief',
    star: true,
    award: 'Bronze in PR',
    photos: [
      { src: '/images/cannes/cannes-bronze.jpg', alt: 'One Plate Society entry board — orange billboard with a single shared plate, membership letter, and branded meal packaging', width: 1400, height: 992 }
    ],
    summary: 'A PR idea for JOOD Kitchen, the Moroccan charity kitchen behind the brief: make corporate social responsibility prestigious. One Plate Society borrows Morocco’s tradition of eating from one shared plate and turns membership into a mark of standing — authorised by the king, earned by supporting those in need.',
    contribution: 'PR strategy and concept, developed to the competition brief under time pressure.',
    outcome: 'Bronze in PR, Cannes Young Lions.',
    publications: [
      { label: 'Bronze in PR — entry (PDF)', href: '/pdfs/cannes-bronze.pdf' }
    ]
  }
];
