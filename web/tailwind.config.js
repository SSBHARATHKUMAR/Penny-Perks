/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,mdx}',
    './components/**/*.{js,jsx,mdx}',
    './lib/**/*.{js,jsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0B',
        // Override pure black so every existing `bg-black` lands on the new base.
        black: '#0A0A0B',
        paper: '#F4F3F0',
        ash: '#9A9A9F',
        glow: '#FFB27A',
        invert: '#F6F5F2',
        penny: '#FF6A1A',
        surface: '#111113',
        'surface-2': '#17171A',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'Inter Tight', 'system-ui', 'sans-serif'],
        display: ['var(--font-bricolage)', 'Bricolage Grotesque', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        serif: ['var(--font-instrument)', 'Instrument Serif', 'Georgia', 'serif'],
      },
      letterSpacing: {
        hud: '0.12em',
      },
      borderColor: {
        hair: 'rgba(255,255,255,0.08)',
      },
      borderRadius: {
        card: '20px',
      },
      maxWidth: {
        page: '1320px',
      },
    },
  },
  plugins: [],
};
