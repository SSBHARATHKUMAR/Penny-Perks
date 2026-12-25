// Every image slot on the marketing site, in one place.
//
// Drop a file into web/public/images/ with the same file name and it renders
// automatically on the next build. If the file is absent, the slot shows a
// clean neutral gradient card (no text, no dashed border, no label), so the
// layout never breaks. Nothing else needs editing.

export type ImageSlot = {
  slot: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const IMAGES: Record<string, ImageSlot> = {
  'team-bhavesh': {
    slot: 'team-bhavesh',
    src: '/images/team-bhavesh.jpg',
    alt: 'Bhavesh B N, CEO of Penny Perks',
    width: 800,
    height: 1200,
  },
  'team-naveen': {
    slot: 'team-naveen',
    src: '/images/team-naveen.jpg',
    alt: 'Naveen V, Founder of Penny Perks',
    width: 800,
    height: 960,
  },
  'pos-page': {
    slot: 'pos-page',
    src: '/images/pos-page.jpg',
    alt: 'Penny Perks Billing sign-in screen over a banana leaf meal',
    width: 1600,
    height: 1000,
  },
  'lms-page': {
    slot: 'lms-page',
    src: '/images/lms-page.jpg',
    alt: 'Penny Perks LMS library dashboard',
    width: 1600,
    height: 1100,
  },
  'restaurant-visual': {
    slot: 'restaurant-visual',
    src: '/images/restaurant-visual.jpg',
    alt: 'Penny Perks POS dine-in floor screen at Hotel Kovai Amirtham',
    width: 1600,
    height: 1000,
  },
  'education-library': {
    slot: 'education-library',
    src: '/images/education-library.jpg',
    alt: 'School library using Penny Perks LMS',
    width: 1600,
    height: 1100,
  },
  'court-display': {
    slot: 'court-display',
    src: '/images/court-display.jpg',
    alt: 'DRAT Chennai admin panel sign-in for the court display system',
    width: 1600,
    height: 1000,
  },
  'drat-project': {
    slot: 'drat-project',
    src: '/images/drat-project.jpg',
    alt: 'Courtroom display board at DRAT and DRT, Chennai, showing hearings in session and adjourned',
    width: 1600,
    height: 1000,
  },
};

export const IMAGE_SLOTS = Object.values(IMAGES);
