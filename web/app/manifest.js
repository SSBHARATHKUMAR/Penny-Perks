export default function manifest() {
  return {
    name: 'Penny Perks',
    short_name: 'Penny Perks',
    description: 'Simple, affordable software that works offline and is set up in a day.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      { src: '/images/logo-pp.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
