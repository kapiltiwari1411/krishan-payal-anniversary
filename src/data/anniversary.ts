export interface TimelineMilestone {
  number: string;
  title: string;
  quote: string;
  description: string;
  dateLabel: string;
  image: string;
  fallbackImage?: string;
  imageAlt: string;
  aspectClass?: string;
  objectPositionClass?: string;
}

export interface AnniversaryConfig {
  projectTitle: string;
  tagline: string;
  couple: {
    groom: string;
    bride: string;
    shortNames: string;
    celebrationTitle: string;
  };
  dates: {
    /** ISO date for the wedding day (1st anniversary is 29 November 2026) */
    weddingDateIso: string;
    weddingDisplay: string;
    anniversaryDateIso: string;
    anniversaryDisplay: string;
  };
  intro: {
    lineOne: string;
    lineTwo: string;
    coupleTitle: string;
    enterLabel: string;
    skipLabel: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    quote: string;
    scrollLabel: string;
  };
  counterSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    anniversaryDayBanner: string;
  };
  timelineSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    milestones: TimelineMilestone[];
  };
  memoriesSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  loveLetter: {
    eyebrow: string;
    heading: string;
    buttonOpen: string;
    buttonClose: string;
    waxMonogram: string;
    paragraphs: string[];
    closing: string;
    signature: string;
  };
  celebration: {
    eyebrow: string;
    headline: string;
    coupleNames: string;
    subtitle: string;
    closingNote: string;
    replayLabel: string;
  };
  music: {
    src: string;
    trackTitle: string;
    artistNote: string;
  };
}

export const ANNIVERSARY_DATA: AnniversaryConfig = {
  projectTitle: 'FOREVER TOGETHER — KRISHAN ❤️ PAYAL',
  tagline: 'TWO HEARTS. ONE JOURNEY. FOREVER TOGETHER.',
  couple: {
    groom: 'KRISHAN TIWARI',
    bride: 'PAYAL TIWARI',
    shortNames: 'KRISHAN & PAYAL',
    celebrationTitle: '1st Wedding Anniversary',
  },
  dates: {
    weddingDateIso: '2025-11-29T00:00:00',
    weddingDisplay: '29 NOVEMBER 2025',
    anniversaryDateIso: '2026-11-29T00:00:00',
    anniversaryDisplay: '29 NOVEMBER 2026',
  },
  intro: {
    lineOne: 'Some love stories are written in the stars...',
    lineTwo: 'Some are written together, forever.',
    coupleTitle: 'KRISHAN & PAYAL',
    enterLabel: 'ENTER THEIR LOVE STORY',
    skipLabel: 'Skip Intro',
  },
  hero: {
    eyebrow: 'Celebrating One Beautiful Year',
    heading: 'HAPPY 1ST ANNIVERSARY',
    quote:
      'One year of togetherness, countless beautiful memories, and a lifetime of love still waiting to unfold.',
    scrollLabel: 'Scroll to unfold their story',
  },
  counterSection: {
    eyebrow: 'One Year of Love',
    heading: '365 Days of Love, Laughter & Togetherness',
    subheading:
      'Every sunrise since November 29, 2025 has woven another quiet thread of grace, devotion, and shared laughter into their forever.',
    anniversaryDayBanner: 'Happy 1st Wedding Anniversary — Today Marks 365 Golden Days',
  },
  timelineSection: {
    eyebrow: 'Their Beautiful Journey',
    heading: 'Five Chapters of Forever',
    subheading:
      'From the moment two paths gently crossed to the first milestone of a lifelong promise.',
    milestones: [
      {
        number: '01',
        title: 'THE BEGINNING',
        quote: 'Two hearts, two dreams, and one beautiful beginning.',
        description:
          'Long before vows were spoken, quiet conversations and gentle understanding built a home where two souls recognized each other.',
        dateLabel: 'Chapter I · Destiny',
        image: '/images/wedding/01-beginning.webp',
        fallbackImage: '/images/wedding/01-beginning.svg',
        imageAlt: 'Krishan Bhaiya and Payal Bhabhi standing together in festive yellow attire',
        aspectClass: 'aspect-[3/4] max-w-sm mx-auto',
        objectPositionClass: 'object-[50%_15%]',
      },
      {
        number: '02',
        title: 'THE WEDDING DAY',
        quote: 'An unforgettable day that marked the beginning of forever.',
        description:
          'Surrounded by blessings, sacred vows, and warm golden light, Krishan and Payal stepped hand in hand into a shared lifetime.',
        dateLabel: '29 November 2025',
        image: '/images/wedding/02-wedding-day.webp',
        fallbackImage: '/images/wedding/02-wedding-day.svg',
        imageAlt: 'Krishan Bhaiya placing the floral varmala garland around Payal Bhabhi on their wedding day',
        aspectClass: 'aspect-[3/2]',
        objectPositionClass: 'object-[50%_20%]',
      },
      {
        number: '03',
        title: 'LITTLE MOMENTS',
        quote: 'Every smile, every laugh, and every memory made together.',
        description:
          'Morning tea, shared glances across the room, unhurried evening walks, and the gentle comfort of knowing you are never alone.',
        dateLabel: 'Chapter III · Everyday Grace',
        image: '/images/wedding/03-little-moments.webp',
        fallbackImage: '/images/wedding/03-little-moments.svg',
        imageAlt: 'Krishan Bhaiya and Payal Bhabhi sharing a loving glance in traditional attire',
        aspectClass: 'aspect-[3/4] max-w-sm mx-auto',
        objectPositionClass: 'object-[50%_15%]',
      },
      {
        number: '04',
        title: 'ONE BEAUTIFUL YEAR',
        quote: '365 days of love, care, understanding, and togetherness.',
        description:
          'Through every season of their first year, patience deepened into strength and affection blossomed into an unshakable bond.',
        dateLabel: '29 November 2026',
        image: '/images/wedding/04-one-year.webp',
        fallbackImage: '/images/wedding/04-one-year.svg',
        imageAlt: 'Krishan Bhaiya and Payal Bhabhi smiling warmly side by side',
        aspectClass: 'aspect-[3/4] max-w-sm mx-auto',
        objectPositionClass: 'object-[50%_18%]',
      },
      {
        number: '05',
        title: 'FOREVER & ALWAYS',
        quote: 'The best chapters of their story are still waiting to be written.',
        description:
          'Year one is only the opening overture — ahead lie decades of dreams, celebrations, and timeless love.',
        dateLabel: 'Chapter V · Eternity',
        image: '/images/wedding/05-forever.webp',
        fallbackImage: '/images/wedding/05-forever.svg',
        imageAlt: 'Krishan Bhaiya and Payal Bhabhi seated together smiling softly',
        aspectClass: 'aspect-[3/4] max-w-sm mx-auto',
        objectPositionClass: 'object-[50%_15%]',
      },
    ],
  },
  memoriesSection: {
    eyebrow: 'Our Memories',
    heading: 'Frames of Timeless Affection',
    subheading:
      'Select any frame to step closer into the cherished moments of Krishan Bhaiya & Payal Bhabhi.',
  },
  loveLetter: {
    eyebrow: 'A Special Love Letter',
    heading: 'A SPECIAL MESSAGE FOR BHAIYA & BHABHI',
    buttonOpen: 'OPEN YOUR LETTER',
    buttonClose: 'FOLD LETTER BACK',
    waxMonogram: 'K ♥ P',
    paragraphs: [
      'Dear Krishan Bhaiya & Payal Bhabhi,',
      'Happy 1st Wedding Anniversary!',
      'Your beautiful journey together is filled with love, happiness, laughter, and countless memories.',
      'May your bond grow stronger with every passing year. May your lives always be filled with smiles, understanding, endless love, and beautiful moments.',
      'Wishing you both a lifetime of happiness and togetherness.',
      'One year down, forever to go!',
    ],
    closing: '',
    signature: 'With lots of love ❤️',
  },
  celebration: {
    eyebrow: 'Grand Finale · 29 November 2026',
    headline: 'ONE YEAR DOWN, FOREVER TO GO.',
    coupleNames: 'KRISHAN ❤️ PAYAL',
    subtitle: 'Happy 1st Anniversary!',
    closingNote: 'Two hearts. One journey. Forever together.',
    replayLabel: 'REPLAY THEIR STORY',
  },
  music: {
    src: '/music/forever-together-theme.mp3',
    trackTitle: 'Forever Together',
    artistNote: 'Soft Piano, Violin & Strings',
  },
};
