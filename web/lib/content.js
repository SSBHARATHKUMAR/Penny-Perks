// Approved COPY (final consolidated master prompt). Facts from the Penny Perks content guide.

export const COMPANY = {
  name: 'Penny Perks',
  domain: 'pennyperks.in',
  url: 'https://pennyperks.in',
  email: 'help@pennyperks.in',
  emails: {
    help: 'help@pennyperks.in',
    hr: 'hr@pennyperks.in',
    ceo: 'ceo@pennyperks.in',
    chair: 'chair@pennyperks.in',
  },
  linkedin: 'https://www.linkedin.com/company/pennyperks/',
  location: 'Tamil Nadu, India',
  whatsapp: '+91 75488 53440',
  whatsappTel: '+917548853440',
  whatsappUrl: 'https://wa.me/917548853440?text=Hi%20Penny%20Perks%2C%20I%27d%20like%20to%20know%20more.',
  udyam: 'UDYAM-TN-02-0514774',
  startupTN: 'STN99649',
};

export const NAV = [
  { label: 'Products', href: '/products' },
  { label: 'Solutions', href: '/solutions/restaurants' },
  { label: 'Services', href: '/services' },
  { label: 'Customers', href: '/customers' },
  { label: 'Company', href: '/about' },
];

export const HERO = {
  chip: 'StartupTN-registered startup',
  leadIn: 'not just a billing app',
  headlineA: 'Run your business.',
  headlineB: 'Not your billing.',
  sub: 'Simple, affordable software that works offline with 1 day setup. Already live in 5 restaurant outlets across Tamil Nadu.',
  primaryCta: { label: 'Book a free demo', href: '/contact' },
  secondaryCta: { label: 'Explore products', href: '/products' },
};

export const APPROACH = {
  captions: [
    'We start by watching how your business really runs.',
    'Then we build only what it needs.',
  ],
};

export const POS = {
  name: 'Penny Perks POS',
  tagline: 'Fast, offline-first billing for restaurants.',
  rowDesc: 'Fast, offline-first billing for restaurants. Waiters order from their phones, the kitchen gets the KOT, and the bill closes with GST ready.',
  intro: 'Take orders, print KOTs, close bills and file GST reports from one screen, even when the internet goes down.',
  badge: 'Live in 5 outlets',
  keywords: ['Offline billing', 'Waiter app', 'KOT', 'GST'],
  setupLine: '1 day setup.',
  features: [
    { title: 'Runs offline', text: "on your outlet's own PC." },
    { title: 'Waiter app', text: "Orders go from the waiter's phone to the kitchen." },
    { title: 'Automatic KOTs', text: 'print straight to the kitchen.' },
    { title: 'One screen for Swiggy and Zomato', text: 'orders.' },
    { title: 'GST-ready sales reports.', text: '' },
  ],
  comingSoon: 'Coming soon: Voice ordering in English and Tamil.',
  steps: [
    { title: 'Install', text: 'at your outlet.' },
    { title: 'Train your staff', text: 'on the counter and the waiter app.' },
    { title: 'Go live', text: 'Billing starts the same day.' },
  ],
  faqs: [
    { q: 'Does it work without internet?', a: "Yes. Billing runs on your outlet's own PC and syncs when the connection is back." },
    { q: 'Do you support Swiggy and Zomato?', a: 'Yes. Their orders arrive in the same screen as your own.' },
    { q: 'How long does setup take?', a: 'Setup takes one day.' },
    { q: 'Is it in Tamil?', a: 'Tamil support is built in.' },
    { q: 'Who do I call for help?', a: 'Our local team. Write to help@pennyperks.in or message +91 75488 53440 on WhatsApp.' },
  ],
};

export const LMS = {
  name: 'Penny Perks LMS',
  kicker: 'Library Management System · Coming 2027',
  tagline: 'A modern library system for schools and colleges.',
  rowDesc: 'A modern library system for schools and colleges. Cataloguing, issue and return, and search that understands what students ask for.',
  intro: 'Run your library without registers. Catalogue every book, issue and return in seconds, and let students search the way they think.',
  badge: 'Coming 2027',
  keywords: ['Cataloguing', 'Issue and return', 'Smart search'],
  features: [
    'Cataloguing',
    'Book issue and return, with fines',
    'Student and staff logins',
    'Smart search across the collection',
    'Reports for librarians and management',
  ],
  audience: "Who it's for: School libraries and college central or department libraries.",
};

export const FUTURE = [
  { name: 'Transport', status: 'Coming soon' },
  { name: 'EduConnect', status: 'Coming soon' },
  { name: 'LawSuit', status: 'Coming soon' },
];

export const SERVICES = [
  { no: '01', title: 'Web platforms', text: 'Role-based web applications with payments, reports and email, like psgvg.in.' },
  { no: '02', title: 'Court display systems', text: "Cause-list display boards for DRAT and DRT, Chennai. Screens show the day's hearings and case status so litigants and advocates know when their matter is up." },
  { no: '03', title: 'Custom business software', text: 'Billing, booking and approval workflows built for your team.' },
];

export const WORK = [
  { id: '01', name: 'psgvg.in', place: 'Coimbatore', category: 'Web platform', result: 'Dyslexia screening in about 5 minutes, in English or Tamil.', href: 'https://psgvg.in' },
  { id: '02', name: 'DRAT and DRT, Chennai', place: 'Chennai', category: 'Display systems', result: 'Digital cause-list boards for the tribunals.', href: null, image: '/images/drat-project.jpg', imageAlt: 'Courtroom display board at DRAT and DRT, Chennai, showing hearings in session and adjourned' },
  { id: '03', name: 'POS outlets', place: 'Tamil Nadu', category: 'Restaurants', result: 'Live in 5 outlets.', href: null, image: '/images/restaurant-visual.jpg', imageAlt: 'Penny Perks POS dine-in floor screen at Hotel Kovai Amirtham' },
];

export const WHY = [
  { title: 'Works without internet.', text: 'Billing never stops, even when Wi-Fi does.' },
  { title: 'Built for India.', text: 'GST reports, Swiggy and Zomato orders, and Tamil support, out of the box.' },
  { title: 'A team you can call.', text: 'Local engineers who set it up with you and answer the phone.' },
];

export const VALUES = [
  { title: 'Customers first', text: 'we build at their counters and in their classrooms.' },
  { title: 'Simple wins', text: "if it needs a manual, we haven't finished." },
  { title: 'Honest by default', text: 'straight answers and real numbers.' },
  { title: 'Built in India, for India', text: 'offline-first, multilingual, GST-ready.' },
  { title: 'Always learning', text: 'engineers first.' },
];

export const STATS = [
  { value: 5, suffix: '', label: 'restaurant outlets running Penny Perks POS' },
  { value: 1, suffix: ' day', label: 'setup' },
  { value: 100, suffix: '%', label: 'offline-capable billing' },
  { value: 9, suffix: '', label: 'engineers on the team' },
];

export const SUPPORTED_BY = [
  { name: 'StartupTN', note: 'Registered with', logo: '/logos/startuptn.png', alt: 'StartupTN', href: 'https://startuptn.in' },
  { name: 'MongoDB', note: 'MongoDB for Startups', logo: '/logos/mongodb.svg', alt: 'MongoDB for Startups', href: 'https://www.mongodb.com' },
  { name: 'Auth0', note: 'Auth0 for Startups', logo: '/logos/auth0.svg', alt: 'Auth0 for Startups', href: 'https://auth0.com' },
  { name: 'Notion', note: 'Notion for Startups', logo: '/logos/notion.svg', alt: 'Notion for Startups', href: 'https://www.notion.so' },
  { name: 'Zoho', note: 'Zoho for MSME', logo: '/logos/zoho.svg', alt: 'Zoho for MSME', href: 'https://www.zoho.com' },
];

export const SUPPORT_LINE = 'Registered with StartupTN · Udyam-registered MSME · Supported by startup programs from MongoDB, Auth0, Notion and Zoho';

export const CONTACT = {
  headline: "Let's talk.",
  sub: "Tell us about your restaurant or campus. We'll reply with a time for a 20-minute demo.",
  closingHeading: 'See Penny Perks POS in your restaurant.',
  closingSub: 'Book a 20-minute demo, free, at your outlet or online.',
  closingStrip: "Running a restaurant or a campus? Let's talk.",
};

export const META = {
  home: {
    title: 'Penny Perks · Offline-first software for restaurants and campuses',
    description: 'Simple, affordable software that works offline. Penny Perks POS is live in 5 restaurant outlets in Tamil Nadu. Book a free demo.',
  },
  pos: {
    title: 'Penny Perks POS · Offline restaurant billing for India',
    description: 'Offline-first restaurant billing with waiter app, KOT printing, Swiggy and Zomato orders, GST reports and 1 day setup.',
  },
  lms: {
    title: 'Penny Perks LMS · Library management for schools and colleges',
    description: 'A modern library system with cataloguing, issue and return, fines and smart search. Coming 2027. Join the early access list.',
  },
  services: {
    title: 'Custom software services · Penny Perks',
    description: 'Web platforms, court display systems and custom business software from a Tamil Nadu engineering team.',
  },
  about: {
    title: 'About Penny Perks · Software for businesses big software forgot',
    description: 'A team of 9 engineers in Tamil Nadu building simple, affordable, offline-first software.',
  },
  contact: {
    title: 'Book a demo · Penny Perks',
    description: 'Book a free 20-minute demo of Penny Perks POS at your outlet or online.',
  },
};
