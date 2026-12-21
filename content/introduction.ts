/** `cutout`: a picture with a transparent background, shown without the print
    border. */
export type IntroPhoto = { src: string; alt: string; width: number; height: number; cutout?: boolean };

/** One paragraph of Lana's introduction, in her own words. With `photos`, text
    and picture sit side by side, and the side alternates down the page: odd
    paragraphs start with their picture, even ones end with it. Several photos
    lie in a pile, first one on top. A paragraph that starts with a picture can
    have an `aside` too: one more on its other side, set a little higher. With a
    `sound`, clicking those `words` (exactly as they appear in the text) plays
    the clip. */
export type IntroParagraph = { text: string; photos?: IntroPhoto[]; aside?: IntroPhoto; sound?: { words: string; src: string } };

export const introduction: IntroParagraph[] = [
  {
    text: 'My first childhood memory is a small ladybug.',
    photos: [
      {
        src: '/images/intro/ladybug.webp',
        alt: 'Crayon drawing of a red and black ladybug on green grass',
        width: 897,
        height: 829,
        cutout: true
      }
    ]
  },
  {
    text: 'As a kid, I wanted to be a pianist and even graduated from a music school la la la. Later, I discovered debating and won some championships. My bachelor’s degree in Political Science was a logical continuation of that story.',
    photos: [
      {
        src: '/images/intro/piano.jpg',
        alt: 'Lana as a girl in a long burgundy dress, bent over the keys of a grand piano',
        width: 960,
        height: 720
      },
      {
        src: '/images/intro/bachelor-graduation.jpg',
        alt: 'Lana in a black graduation gown with a red stole, other graduates in caps and gowns behind her',
        width: 575,
        height: 730
      }
    ]
  },
  {
    text: 'Eventually, I found my home in marketing. For 8 years, I’ve worked in different roles and from different perspectives, in creative agencies and in-house teams. I gained practical knowledge, competed in Cannes Young Lions, and brought home a medal.',
    photos: [
      {
        src: '/images/intro/cannes.jpg',
        alt: 'Lana and her teammate with their Young Lions medals on the red-carpet steps in Cannes',
        width: 829,
        height: 1000
      },
      {
        src: '/images/intro/young-lions-georgia.jpg',
        alt: 'Lana and her teammate laughing hand in hand on stage, medals around their necks, at the Young Lions Georgia awards',
        width: 1000,
        height: 749
      },
      {
        src: '/images/intro/cannes-certificate.jpg',
        alt: 'Lana and her teammate beaming and holding hands, Lana with their bronze certificate',
        width: 960,
        height: 548
      },
      {
        src: '/images/intro/cannes-group.jpg',
        alt: 'Lana and her teammate with a cheerful group around a table at the Young Lions Competitions in Cannes',
        width: 960,
        height: 720
      }
    ],
    aside: {
      src: '/images/intro/marketing-house.jpg',
      alt: 'Crayon drawing of a house between a tree and a river under a yellow sun, with “Marketing” written along the path to its door',
      width: 900,
      height: 870
    }
  },
  {
    text: 'In 2025, my life changed drastically: I left my country, pursued a Master’s degree in Communication Science (Marketing), and took a pause from my full-time job. I traveled, explored, experienced new things, and decided somewhere along the way that “it is tiiimeee” (Mariah Carey is singing in the background) to come back.',
    photos: [
      {
        src: '/images/intro/amsterdam-graduation.jpg',
        alt: 'Lana kneeling in the main hall of Vrije Universiteit Amsterdam with flowers, her diploma folder and a golden trophy balloon reading “Champion #1”',
        width: 632,
        height: 1050
      },
      {
        src: '/images/intro/working-on-sofa.jpg',
        alt: 'Lana curled up on a sofa in the sun, working on a laptop with earphones in',
        width: 900,
        height: 896
      },
      {
        src: '/images/intro/japan-torii.jpg',
        alt: 'Lana laughing in surprise on a path lined with bright orange torii gates in Japan',
        width: 788,
        height: 1050
      }
    ],
    sound: { words: 'it is tiiimeee', src: '/audio/its-time.mp3' }
  }
];
