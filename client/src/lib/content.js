// Copy sourced from Penny-Perks-Website-Content-Guide.pdf (Dec 2026).
// Items marked [confirm] in the guide are labelled as such on the site.

export const COMPANY = {
  name: "Penny Perks",
  website: "https://pennyperks.in",
  emails: {
    general: "hello@pennyperks.in",
    chair: "chair@pennyperks.in",
    ceo: "ceo@pennyperks.in",
    sales: "sales@pennyperks.in",
    careers: "careers@pennyperks.in",
    support: "support@pennyperks.in",
  },
  linkedin: "https://www.linkedin.com/company/pennyperks/",
  udyam: "UDYAM-TN-02-0514774",
  startupTn: "STN99649",
  location: "Tamil Nadu, India",
};

export const SUPPORTED_BY = [
  "StartupTN",
  "MongoDB for Startups",
  "Auth0 for Startups",
  "Notion for Startups",
  "Zoho for MSME",
];

export const LEADERSHIP = [
  {
    name: "Bhavesh B N",
    designation: "CEO",
    email: COMPANY.emails.ceo,
    photoUrl: "/images/photos/bhavesh-b-n.jpg",
    photoUrlSmall: "/images/photos/bhavesh-b-n-800.jpg",
    photoWebp: "/images/photos/bhavesh-b-n.webp",
    photoWebpSmall: "/images/photos/bhavesh-b-n-800.webp",
  },
  {
    name: "Naveen V",
    designation: "Founder",
    focus: "Corporate affairs and Administration",
    phone: "9094935582",
    email: COMPANY.emails.chair,
    photoUrl: "/images/photos/naveen-v.jpg",
    photoUrlSmall: "/images/photos/naveen-v-800.jpg",
    photoWebp: "/images/photos/naveen-v.webp",
    photoWebpSmall: "/images/photos/naveen-v-800.webp",
  },
];

export const POS = {
  name: "Penny Perks POS",
  tagline: "Fast, offline-first billing for restaurants.",
  badge: "Live in 5 outlets",
  keywords: "Offline billing · Waiter app · KOT · GST",
  features: [
    { title: "Works without internet", text: "Runs offline on the outlet's own PC. Billing never stops, even when Wi-Fi does." },
    { title: "Waiter mobile ordering", text: "Waiters take orders from their phones instead of walking back to the counter." },
    { title: "Automatic kitchen tickets", text: "KOTs print to the kitchen automatically, so orders don't get lost." },
    { title: "Delivery apps in one screen", text: "Swiggy and Zomato orders arrive in one screen alongside your own billing." },
    { title: "GST-ready sales reports", text: "GST reports, out of the box — built for how Indian restaurants actually work." },
    { title: "One clear yearly price", text: "₹12,000 per outlet per year, plus a one-time setup fee of ₹5,000. Includes updates and support. No per-transaction fees." },
  ],
  comingSoon: "Coming soon: voice ordering in English and Tamil.",
  steps: [
    { title: "Install", text: "We install Penny Perks POS on your outlet's own PC." },
    { title: "Train staff", text: "Our local engineers set it up with you and train your team." },
    { title: "Go live", text: "Billing runs offline from day one, with sync when internet is available." },
  ],
  faqs: [
    {
      q: "What happens when the internet goes down?",
      a: "Billing keeps working on your outlet's PC. Penny Perks POS is offline-first, so orders, KOT printing and bills continue as normal.",
    },
    {
      q: "What does it cost?",
      a: "₹12,000 per outlet per year, plus a one-time setup fee of ₹5,000. This includes updates and support, with no per-transaction fees.",
    },
    {
      q: "Can waiters take orders on phones?",
      a: "Yes. Waiters can take orders from their phones, and kitchen order tickets print automatically.",
    },
    {
      q: "Do Swiggy and Zomato orders come into the same screen?",
      a: "Yes, delivery orders arrive in one screen alongside your counter billing.",
    },
  ],
};

export const LMS = {
  name: "Penny Perks LMS",
  tagline: "A modern library system for schools and colleges.",
  badge: "Coming 2027",
  features: [
    "Book cataloguing",
    "Book issue and return, with fines",
    "Student and staff logins",
    "Smart search across the collection",
    "Reports for librarians and management",
  ],
  inDevelopment: "Natural-language search (for example, “books on thermodynamics for 2nd year”) is in development.",
  audience: "Who it's for: school libraries and college central or department libraries.",
};

export const FUTURE_PRODUCTS = ["Penny Perks Transport", "Penny Perks EduConnect", "Penny Perks LawSuit"];

export const SERVICES = [
  {
    no: "01",
    title: "Web platforms",
    text: "Role-based web applications with payments, reports and email, like psgvg.in.",
  },
  {
    no: "02",
    title: "Court display board systems",
    text: "Cause-list display boards for the Debts Recovery Appellate Tribunal (DRAT) and Debts Recovery Tribunal (DRT), Chennai. They show the day's hearings and case status on screens, so litigants and advocates know when their matter is up.",
  },
  {
    no: "03",
    title: "Custom business software",
    text: "Billing, booking and approval workflows built for your team.",
  },
];

export const WHY = [
  { title: "Works without internet", text: "Billing never stops, even when Wi-Fi does." },
  { title: "Built for India", text: "GST reports, Swiggy and Zomato orders and Tamil support, out of the box." },
  { title: "Priced for small businesses", text: "One clear yearly price, with no per-transaction fees." },
  { title: "A team you can call", text: "Local engineers who set it up with you and answer the phone." },
];

export const VALUES = [
  { title: "Customers first", text: "We build with our users, at their counters and in their classrooms." },
  { title: "Simple wins", text: "If it needs a manual, we haven't finished building it." },
  { title: "Honest by default", text: "Clear pricing, real numbers, no hidden fees." },
  { title: "Built in India, for India", text: "Offline-first, multilingual, and GST-ready from day one." },
  { title: "Always learning", text: "We are engineers first, and we keep getting better." },
];

export const MILESTONES = [
  { when: "To be confirmed", what: "Penny Perks founded" },
  { when: "To be confirmed", what: "First Penny Perks POS outlet goes live" },
  { when: "2026", what: "psgvg.in launched for PSG & Sons' Charities" },
  { when: "Oct 2026", what: "Registered with StartupTN (STN99649)" },
  { when: "To be confirmed", what: "Cause-list display boards delivered to DRAT and DRT, Chennai" },
  { when: "Nov 2026", what: "Accepted into startup programs from MongoDB, Auth0, Notion and Zoho for MSME" },
  { when: "2027", what: "Penny Perks LMS launch" },
];
