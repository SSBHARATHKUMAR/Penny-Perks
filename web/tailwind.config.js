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
        ink: '#000000',
        paper: '#F2F2F2',
        ash: '#8A8A8A',
        glow: '#9FC4FF',
        invert: '#F4F4F2',
        penny: '#FF6A1A',
      },
      fontFamily: {
        sans: ['var(--font-space)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        hud: '0.22em',
      },
      borderColor: {
        hair: 'rgba(242,242,242,0.12)',
      },
    },
  },
  plugins: [],
};
