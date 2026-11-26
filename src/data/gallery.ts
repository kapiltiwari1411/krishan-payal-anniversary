/**
 * Centralized Image & Memory Gallery Configuration
 * ---------------------------------------------------------------------------
 * Photographs are stored in optimized WebP format inside:
 *   - public/images/couple/
 *   - public/images/wedding/
 *   - public/images/memories/
 * Original SVG artwork files remain as fallbackSrc backups.
 */

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  dateLabel: string;
  category: 'couple' | 'wedding' | 'memories';
  src: string;
  fallbackSrc: string;
  aspectClass: string;
  objectPositionClass: string;
  tiltDeg: number;
  isPlaceholder: boolean;
}

export const HERO_PORTRAIT = {
  src: '/images/couple/hero-portrait.webp',
  fallbackSrc: '/images/couple/hero-portrait.svg',
  alt: 'Krishan Tiwari and Payal Tiwari on their wedding evening beneath golden lights',
  caption: 'Krishan Bhaiya & Payal Bhabhi · 29 November 2026',
  objectPositionClass: 'object-[50%_8%]',
  isPlaceholder: false,
};

export const CELEBRATION_PORTRAIT = {
  src: '/images/couple/celebration-portrait.webp',
  fallbackSrc: '/images/couple/celebration-portrait.svg',
  alt: 'Forever Together — Krishan Tiwari and Payal Tiwari 1st Wedding Anniversary Keepsake',
  caption: 'First Anniversary Keepsake',
  objectPositionClass: 'object-center',
  isPlaceholder: false,
};

export const MEMORY_GALLERY: GalleryItem[] = [
  {
    id: 'memory-01',
    title: 'Sacred Promises',
    caption: 'Under a shower of blessings and garlands, two worlds quietly became one.',
    dateLabel: '29 November 2025',
    category: 'wedding',
    src: '/images/memories/memory-01.webp',
    fallbackSrc: '/images/memories/memory-01.svg',
    aspectClass: 'aspect-[3/2]',
    objectPositionClass: 'object-[50%_20%]',
    tiltDeg: -2.0,
    isPlaceholder: false,
  },
  {
    id: 'memory-02',
    title: 'Quiet Radiance',
    caption: 'A timeless portrait wrapped in gentle shadow, crimson silk, and quiet devotion.',
    dateLabel: 'Wedding Chapter',
    category: 'couple',
    src: '/images/memories/memory-02.webp',
    fallbackSrc: '/images/memories/memory-02.svg',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[50%_8%]',
    tiltDeg: 1.8,
    isPlaceholder: false,
  },
  {
    id: 'memory-03',
    title: 'Unspoken Joy',
    caption: 'A quiet glance and an effortless smile that say everything without a word.',
    dateLabel: 'Cherished Moment',
    category: 'memories',
    src: '/images/memories/memory-03.webp',
    fallbackSrc: '/images/memories/memory-03.svg',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[50%_8%]',
    tiltDeg: -1.4,
    isPlaceholder: false,
  },
  {
    id: 'memory-04',
    title: 'Hand in Hand',
    caption: 'Walking side by side through seasons of grace, strength, and endless warmth.',
    dateLabel: 'Together Always',
    category: 'memories',
    src: '/images/memories/memory-04.webp',
    fallbackSrc: '/images/memories/memory-04.svg',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[50%_12%]',
    tiltDeg: 2.2,
    isPlaceholder: false,
  },
  {
    id: 'memory-05',
    title: 'Festive Grace',
    caption: 'Golden hues, bright smiles, and the warmth of celebrations shared together.',
    dateLabel: 'Year One',
    category: 'memories',
    src: '/images/memories/memory-05.webp',
    fallbackSrc: '/images/memories/memory-05.svg',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[50%_8%]',
    tiltDeg: -1.8,
    isPlaceholder: false,
  },
  {
    id: 'memory-06',
    title: 'Royal Forever',
    caption: 'Beneath warm evening lights — celebrating one beautiful year and forever to come.',
    dateLabel: '29 November 2026',
    category: 'couple',
    src: '/images/memories/memory-06.webp',
    fallbackSrc: '/images/memories/memory-06.svg',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[50%_8%]',
    tiltDeg: 1.5,
    isPlaceholder: false,
  },
];
