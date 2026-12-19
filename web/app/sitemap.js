const BASE = 'https://pennyperks.in';

const routes = [
  '',
  '/products',
  '/products/pos',
  '/products/lms',
  '/solutions',
  '/solutions/restaurants',
  '/solutions/education',
  '/services',
  '/customers',
  '/about',
  '/team',
  '/careers',
  '/contact',
  '/technology',
  '/news',
  '/blog',
  '/trust',
  '/privacy',
  '/terms',
  '/refunds',
];

export default function sitemap() {
  const now = new Date().toISOString();
  return routes.map((route) => ({
    url: `${BASE}${route}`,
    lastModified: now,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route.startsWith('/products') ? 0.9 : 0.7,
  }));
}
