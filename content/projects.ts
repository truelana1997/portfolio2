export type ProjectContext = 'Creative Agency' | 'In-house' | 'University' | 'Freelance' | 'Competition' | 'Personal';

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

/** A prize or shortlisting, taken only from what the project's own material
    says. `count` draws that many medals, for several of one kind at one event. */
export type Award = {
  level: 'Gold' | 'Silver' | 'Bronze' | 'Shortlist';
  count?: number;
  event: string;
  categories?: string;
};

export type Project = {
  id: string;
  title: string;
  /** Its name on the timeline rail: the brand, on up to two short lines; the
      title if left out. Neighbouring projects with the same tab share one stop. */
  tab?: string;
  context: ProjectContext;
  /** Shown as Agency and Client on the card; left out when not known. For
      in-house work `client` is the company, named in the heading above its projects. */
  agency?: string;
  client?: string;
  /** What kind of brand the client is, in a word or two: a small label beside its name. */
  clientType?: string;
  period: string;
  periodIsEstimated: boolean;
  duration: string;
  star: boolean;
  /** Shown as medals under the photos. */
  awards?: Award[];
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
      not in 16:9, whose thumbnail carries black bars, or one with a better
      moment to show. Shown whole. */
  filmPoster?: string;
  /** Further films (YouTube links), each a slide after the photos. */
  films?: string[];
  /** Shown under About, which is left out while this is empty. A blank line starts a new paragraph; a single line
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
    tab: 'Shake',
    context: 'Freelance',
    agency: 'Starcom Georgia',
    client: 'Shake.ge',
    clientType: 'RTD drink',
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
    id: 'un-women',
    title: 'Change Has a Female Voice',
    tab: 'UN Women',
    context: 'Creative Agency',
    agency: 'Leavingstone',
    client: 'UN Women',
    clientType: 'International organisation',
    period: '2025 · estimated',
    periodIsEstimated: true,
    duration: 'Campaign',
    star: false,
    awards: [
      { level: 'Gold', event: 'Anthem Awards 2025' },
      { level: 'Bronze', count: 3, event: 'Kyiv International Advertising Festival', categories: 'PR Campaigns, Small Budget Campaign, Culture & Local' }
    ],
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
      'While we were working on this project, protests erupted against the authoritarian government. Naturally, this became a moment to rethink the campaign. The context had become far more challenging. However, women were playing, and still play, a significant role in the movement. We decided to encourage them and highlight their strength and leadership.\n\n' +
      'Deliverables:\n' +
      '– Strategy\n' +
      '– Creative Concept\n' +
      '– Qualitative research (focus groups)\n' +
      '– Social media assets\n' +
      '– Influencers\n' +
      '– Event activations (Stand-ups)\n' +
      '– Media Plan\n\n' +
      'The work involved researching documents and archival materials, resulting in a brilliant creative solution from the art director: using the calligraphy of these female leaders as the primary typographic design, which was supported by the entire team and the client.',
    contribution: 'Account Manager — helped shape and deliver a campaign that responded to a rapidly changing political context.'
  },
  {
    id: 'liberty',
    title: 'Clear Facts in a Complex World',
    tab: 'Radio Free Europe',
    context: 'Creative Agency',
    agency: 'Leavingstone',
    client: 'Radio Free Europe/Radio Liberty',
    clientType: 'Media',
    period: '2024',
    periodIsEstimated: false,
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
      'Radio Free Europe/Radio Liberty is an American-funded media organisation that reported in 23 countries at the time. The goal of the campaign was to communicate that Radio Liberty provides unbiased, factual reporting without being too complicated. The challenge was to create a video minimal in design and impactful in narrative. However, the biggest challenge was the scale of the project, developing a campaign for 23 countries.\n\n' +
      '“Clear Facts in a Complex World”\n\n' +
      'Deliverables:\n' +
      '– Creative Concept\n' +
      '– Main video, 30–60 seconds\n' +
      '– Key visual for print and digital\n' +
      '– Versions for 23 countries and 26 languages\n\n' +
      'The highlight of the project was working with the camera-robot on the set.',
    contribution: 'Account Manager — supported a campaign designed for adaptation across 23 countries and 26 languages.',
    outcome: 'Delivered a master film, key visual, and international adaptations.'
  },
  {
    id: 'zedazeni-uefa',
    title: 'Georgia’s Official Cheering Beer',
    tab: 'Zedazeni',
    context: 'Creative Agency',
    agency: 'Leavingstone',
    client: 'Zedazeni',
    clientType: 'Beer',
    period: '2024',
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
      'Georgia was about to play at UEFA Euro 2024, and Zedazeni wanted to become the nation’s official way of cheering. We had only a few weeks before kickoff.\n\n' +
      'I led the limited-edition packaging from concept to shelf: a bottle that wears the Georgian flag, with its own football chant. Then I built the PR campaign around it, so the launch felt like part of the football moment, not an ad bolted onto it.',
    contribution: 'Directed the limited-edition packaging launch for Zedazeni as Georgia’s official UEFA 2024 cheering beer, paired with an integrated PR campaign that rode the national football moment.'
  },
  {
    id: 'gwp',
    title: 'Every Drop is Precious',
    tab: 'GWP',
    context: 'Creative Agency',
    client: 'Georgian Water and Power',
    clientType: 'Water supplier',
    period: '2024',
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
      'The campaign follows drinking water on its way to the tap — from the mountain source, through collection and filtration, to quality control in the lab and distribution to homes — under the line “Getting drinking water takes a lot of work”.\n\n' +
      'Watch the lab scene closely: I’m in it, as an extra.',
    contribution: 'Campaign to raise awareness of water consumption.'
  },
  {
    id: 'ravi',
    title: 'Why Not?',
    tab: 'RAVI',
    context: 'Creative Agency',
    agency: 'Leavingstone',
    client: 'RAVI',
    clientType: 'Beer',
    period: '2023',
    periodIsEstimated: false,
    duration: 'Campaign',
    star: false,
    awards: [{ level: 'Shortlist', event: 'AD Black Sea' }],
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
      'RAVI beer was created to speak directly to Gen Z in Georgia. The name itself translates to “Dunno”, a word you constantly hear from Gen Z. Paired with the slogan “Why Not?”, it became the perfect duo to express spontaneity, freedom, and self-expression. The goal was to make Gen Z feel seen, heard, and supported through a beer brand that speaks their language.\n\n' +
      'Instead of big names, we chose micro-influencers: niche voices within Gen Z communities who felt authentic and relatable due to their lifestyle. Take Sophya, a cat mom who has adopted more than ten cats. Older people often don’t understand why we raise pets like children. So her line was “First, I’ll raise them”, and the answer was “Why Not?”\n\n' +
      'The response exceeded expectations. At one point, it became almost impossible to find RAVI in stores. All this effort paid off with a place on the shortlist at the AD Black Sea festival.',
    contribution: 'Campaign work centred on relatable micro-influencers and authentic community voices.',
    outcome: 'Shortlisted at the AD Black Sea festival.'
  },
  {
    id: 'hi-app',
    title: 'New App for Students',
    tab: 'Hi App',
    context: 'Creative Agency',
    client: 'TBC Bank',
    clientType: 'Bank',
    period: '2023',
    periodIsEstimated: false,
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
  },
  // extra.ge, in-house. All four carry Lana's years at the company, which show
  // once, in the heading above them.
  {
    id: 'extra-ge-billboards',
    title: 'OOH Campaign',
    tab: 'extra.ge',
    context: 'In-house',
    client: 'extra.ge',
    clientType: 'Online marketplace',
    period: '2020–2023', // the campaign itself: September 2021 – January 2022
    periodIsEstimated: false,
    duration: 'In-house marketing team',
    star: false,
    photos: [
      { src: '/images/extra-ge/billboard-svaneti.jpg', alt: 'extra.ge billboard in a regional language among the autumn mountains of Svaneti', width: 710, height: 530 },
      [
        { src: '/images/extra-ge/billboard-ushguli.jpg', alt: 'Facebook post joking that it needs a translation of an extra.ge billboard in a regional language, in a mountain village', width: 826, height: 904 },
        { src: '/images/extra-ge/billboard-megrelian.jpg', alt: 'A Megrelian-language page shares an extra.ge billboard written in Megrelian', width: 563, height: 910 }
      ],
      [
        { src: '/images/extra-ge/billboard-left-bank.jpg', alt: 'Instagram story of the extra.ge billboard “This is the left bank” over a riverside road, thanking the brand for the reminder', width: 443, height: 788 },
        { src: '/images/extra-ge/billboard-night.jpg', alt: 'Facebook post of a lit extra.ge billboard at night, asking why the brand is teasing people', width: 431, height: 910 }
      ]
    ],
    frame: '16 / 9',
    video: 'https://www.youtube.com/watch?v=wbVtzycuFeA',
    videoOpens: true,
    filmPoster: '/images/extra-ge/billboard-film-poster.jpg',
    summary: 
      'Today extra.ge is one of Georgia’s big online marketplaces. Back then it was a startup with a small marketing budget, so our in-house team made everything itself. The goal was awareness across the whole country, not only in the capital, with billboards odd enough that people would share them for us.\n\n' +
      'Georgians have a running joke: “Happy New Year, before the lines get overloaded.” So we wished everyone a happy New Year four months early, with no explanation. People took photos, made memes and asked if everything was all right.\n\n' +
      'On New Year’s Eve, the CEO and the team went out and crossed the words “in advance” (წინასწარ) off the billboard themselves. That blew up as well.\n\n' +
      'Each place got its own message. In Zugdidi, where people speak Megrelian, the billboards spoke Megrelian too.\n\n' +
      'The billboards turned into user-generated content, and traffic was five times higher.',
    contribution: 'Member of the in-house marketing team.'
  },
  {
    id: 'extra-ge-televisions',
    title: 'TV TV TV TV',
    tab: 'extra.ge',
    context: 'In-house',
    client: 'extra.ge',
    clientType: 'Online marketplace',
    period: '2020–2023', // the campaign itself: March 2022
    periodIsEstimated: false,
    duration: 'In-house marketing team',
    star: false,
    photos: [
      [
        { src: '/images/extra-ge/tv-meme.jpg', alt: 'extra.ge meme from the 2022 Oscars slap: the man being hit is labelled “TV”, the one hitting “extra.ge customer”', width: 461, height: 576 },
        { src: '/images/extra-ge/tv-sms.jpg', alt: 'Two playful text messages from extra.ge about having to sell a lot of televisions by the end of March', width: 329, height: 584 }
      ],
      { src: '/images/extra-ge/tv-rename.jpg', alt: 'extra.ge Facebook post “changing its name” to “Televisions-Televisions”, with a customer joining in', width: 535, height: 489 },
      { src: '/images/extra-ge/tv-cases.jpg', alt: 'extra.ge Facebook post made only of the word “television” in every Georgian noun case — 29,983 people reached', width: 1017, height: 405 },
      { src: '/images/extra-ge/tv-meme-post.jpg', alt: 'extra.ge Facebook post asking when people get paid, with the Oscars meme in the comments — 43,622 people reached', width: 1016, height: 922 },
      { src: '/images/extra-ge/post-sms.jpg', alt: 'extra.ge Facebook post, “Did you get our latest SMS?”, with a customer joking back', width: 648, height: 571 },
      { src: '/images/extra-ge/post-question.jpg', alt: 'extra.ge Facebook post asking followers a question — 37,662 people reached, 154 comments', width: 737, height: 492 }
    ],
    frame: '4 / 3',
    summary: 
      'extra.ge sold products from more than 150 merchants, in all kinds of categories. But one month, the marketing team got a very specific task: sell a set number of TVs, without using any ads.\n\n' +
      'We started with a provocative text message to catch our customers’ attention: our CEO had told us to sell as many TVs as possible. It was true, he really had.\n\n' +
      'Then we took the joke to Facebook. We asked people when they get paid. We said our boss would fire us. We changed our brand name to “Televisions-Televisions” for a day. When everyone was talking about the slap at the Oscars, we made it about TVs too. Instead of hiding that we had to sell, we let people in on it.\n\n' +
      'We sold three times the target our leadership had set, and we won customers’ hearts along the way. Market research showed that extra.ge was a beloved brand, and when people were asked which campaign they remembered, 7 out of 10 named the TV one. It was our biggest step towards becoming a lovemark.',
    contribution: 'Member of the in-house marketing team.'
  },
  {
    id: 'extra-ge-sruti',
    title: 'Sruti – The Vacuum Cleaner',
    tab: 'extra.ge',
    context: 'In-house',
    client: 'extra.ge',
    clientType: 'Online marketplace',
    period: '2020–2023', // the campaign itself: May – June 2022
    periodIsEstimated: false,
    duration: 'In-house marketing team',
    star: false,
    photos: [
      [
        { src: '/images/extra-ge/sruti-desk.jpg', alt: 'A robot vacuum cleaner sitting at an office desk on a stack of books — extra.ge’s new colleague, Sruti', width: 950, height: 1187 },
        { src: '/images/extra-ge/extra-ge-sruti-intro.jpg', alt: 'TikTok — “Meet our new colleague”: Sruti the robot vacuum on an office chair, wearing a headset', width: 576, height: 1024, clip: '/videos/extra-ge-sruti-intro.mp4' }
      ],
      { src: '/images/extra-ge/sruti-vacancy.jpg', alt: 'extra.ge Facebook post advertising a marketing assistant job, with requirements only a vacuum cleaner could meet', width: 1392, height: 1188 },
      [
        { src: '/images/extra-ge/sruti-post.jpg', alt: 'extra.ge Facebook post introducing Sruti as a new colleague, with a thank-you comment from Sruti', width: 583, height: 865 },
        { src: '/images/extra-ge/sruti-surname.jpg', alt: 'extra.ge Facebook post announcing that Sruti now has a surname, Maragshia, with the vacuum outside a public building in Tbilisi', width: 1356, height: 1426 }
      ],
      { src: '/images/extra-ge/extra-ge-sruti-independence.jpg', alt: 'TikTok — Sruti the robot vacuum travels through Tbilisi with a Georgian flag on Independence Day', width: 576, height: 1024, clip: '/videos/extra-ge-sruti-independence.mp4' },
      { src: '/images/extra-ge/sruti-profile.jpg', alt: 'Sruti Maragshia’s own Facebook profile — works at Extra.ge, former house cleaner, motto “Dust is Love”', width: 832, height: 785 },
      { src: '/images/extra-ge/extra-ge-office.jpg', alt: 'TikTok — “8 pm and you think you’re alone in the office…”, until Sruti the robot vacuum rolls through the empty extra.ge office', width: 576, height: 1024, clip: '/videos/extra-ge-office.mp4' }
    ],
    frame: '4 / 3',
    summary: 
      'We didn’t stop at the TVs. The next challenge was to sell robot vacuum cleaners.\n\n' +
      'So we decided to hire a robot. We posted a vacancy on our social media and even put its requirements up on different hiring platforms. To make it more fun, we gave the robot its own profiles on social media, and people got interested in its life.\n\n' +
      'Its name was Sruti. Our TikTok videos with Sruti went viral, and we took Sruti everywhere we went. In the end, we even asked people what Sruti’s surname should be. They chose Maragshia: in Georgian, “maragshia” means “it’s in stock”, and with its -ia ending it sounds like a real Georgian surname.\n\n' +
      'The campaign was fully organic. The comment section was active 24/7, and sales went up.',
    contribution: 'Member of the in-house marketing team.'
  },
  {
    id: 'extra-ge-social',
    title: 'Building a Community',
    tab: 'extra.ge',
    context: 'In-house',
    client: 'extra.ge',
    clientType: 'Online marketplace',
    period: '2020–2023',
    periodIsEstimated: false,
    duration: 'In-house marketing team',
    star: false,
    photos: [
      { src: '/images/extra-ge/halloween.jpg', alt: 'extra.ge and Mastercard Halloween artwork — “Buy everything for Halloween”, with pumpkins and cobwebs', width: 646, height: 646 },
      { src: '/images/extra-ge/gifts.jpg', alt: 'extra.ge artwork — “Already 23 gifts, find many more”, with a detective following footprints to a present', width: 688, height: 688 },
      [
        { src: '/images/extra-ge/santa-site.jpg', alt: '“Give Santa a rest” — the extra.ge and Mastercard Christmas gift page', width: 862, height: 928 },
        { src: '/images/extra-ge/filter-santa.jpg', alt: 'Instagram story using extra.ge’s Christmas filter, which picks a gift above the person’s head', width: 391, height: 684 }
      ],
      [
        { src: '/images/extra-ge/filter-santa-post.jpg', alt: 'extra.ge video post, “What is Santa giving you?”, showing the gift filter', width: 496, height: 558 },
        { src: '/images/extra-ge/filter-easter.jpg', alt: 'Two women laughing in a selfie with extra.ge’s Easter filter — an Easter cake and rainbow stars', width: 465, height: 738 }
      ],
      [
        { src: '/images/extra-ge/octopus.jpg', alt: 'extra.ge Facebook post, September 2022 — reversible octopus plush toys, smiling on one side and grumpy on the other, at 45% off', width: 1092, height: 1282 },
        { src: '/images/extra-ge/fridge.jpg', alt: 'extra.ge Facebook post, October 2022 — “Buy a fridge from your favourite store”, an open fridge full of food above the stores’ logos', width: 1094, height: 1320 }
      ],
      [
        { src: '/images/extra-ge/dyson.jpg', alt: 'extra.ge Facebook post, December 2022 — the Dyson Airwrap Special Edition, with only a few left', width: 1080, height: 1280 },
        { src: '/images/extra-ge/bog-gift.jpg', alt: 'extra.ge and Bank of Georgia post, December 2022 — every 100th purchase in instalments is a gift, with a smartwatch and an instant camera', width: 1076, height: 1342 }
      ],
      { src: '/images/extra-ge/bog-installments.jpg', alt: 'extra.ge and Bank of Georgia carousel ad, December 2022 — pay in parts over 6 months at 0%, with an armchair', width: 1086, height: 780 },
      { src: '/images/extra-ge/extra-ge-valentine.jpg', alt: 'TikTok — a woman at her desk tries extra.ge’s Valentine’s Day fortune filter', width: 576, height: 1024, clip: '/videos/extra-ge-valentine.mp4' },
      { src: '/images/extra-ge/tiktok.jpg', alt: 'Five videos from extra.ge’s TikTok, filmed around the office', width: 1517, height: 498 },
      { src: '/images/extra-ge/group.jpg', alt: 'extra.ge’s Facebook group, with 10.5K members', width: 1250, height: 677 }
    ],
    frame: '19 / 10',
    summary: 
      'Beyond the big campaigns, there was the everyday work, and a lot of it: a landing page for every campaign, filters, merch, and all of our social media, from Facebook and Instagram to TikTok and LinkedIn.\n\n' +
      'My very first task at the company was to build a community. Facebook is still very active in Georgia, so I started a Facebook group. I shared news, games and sales there, but most importantly, it gave our customers a place to share feedback and talk to each other about our products.\n\n' +
      'My second milestone was growing our Instagram from 150 followers to 10,000. That number really mattered: only then could we add links, and Instagram became a source of organic traffic to our website.\n\n' +
      'I still remember the first video I posted on TikTok. It’s fun to look back on these moments, because from there our goals only grew bigger, from boosting the app to raising awareness.\n\n' +
      'The team grew with them, from 2 people in marketing to 9. Working with that team was a dream, and the freedom we had was mesmerizing.',
    contribution: 'Member of the in-house marketing team.'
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
    awards: [{ level: 'Gold', event: 'Young Lions Georgia', categories: 'PR' }],
    photos: [
      { src: '/images/cannes/cannes-gold.jpg', alt: 'Gold entry board — “Sports that are not for girls”, built around judo world medallist Eter Liparteliani', width: 1400, height: 990 }
    ],
    summary: 'We, Gen Z, are rebellious. Tell us something is not for us, and we protest. So we wanted to cover the streets with a sentence that makes you angry: “Sports that are not for girls”. Scan the QR code, and Georgia’s female champions prove it wrong.',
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
    awards: [{ level: 'Bronze', event: 'Cannes Young Lions', categories: 'PR' }],
    photos: [
      { src: '/images/cannes/cannes-bronze.jpg', alt: 'One Plate Society entry board — orange billboard with a single shared plate, membership letter, and branded meal packaging', width: 1400, height: 992 }
    ],
    summary: 'In Morocco, people share a meal from one plate, each eating from their own portion. We wanted to make that plate as big as possible, big enough for a Guinness World Record, and invite companies to take their portion of responsibility. Those who help end poverty join a society, with members authorised by the King.',
    contribution: 'PR strategy and concept, developed to the competition brief under time pressure.',
    outcome: 'Bronze in PR, Cannes Young Lions.',
    publications: [
      { label: 'Bronze in PR — entry (PDF)', href: '/pdfs/cannes-bronze.pdf' }
    ]
  }
];
