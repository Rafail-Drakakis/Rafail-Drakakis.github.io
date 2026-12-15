/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#070b0a',
          900: '#0c1412',
          800: '#13201c',
          700: '#1a2e28',
        },
      },
      fontFamily: {
        sans: ['"Figtree"', 'ui-sans-serif', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        display: '-0.035em',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.65s ease-out both',
      },
    },
  },
  plugins: [],
};
