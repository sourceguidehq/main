import type { Config } from 'tailwindcss';
import animate from 'tailwindcss-animate';

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './comps/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      // One fluid value: per-breakpoint padding only applies to `screens` below.
      padding: 'clamp(1.25rem, 4vw, 2rem)',
      screens: { '2xl': '1200px' },
    },
    extend: {
      colors: {
        background: token('background'),
        foreground: token('foreground'),
        card: token('card'),
        muted: token('muted'),
        'muted-foreground': token('muted-foreground'),
        border: token('border'),
        control: token('control'),
        brand: token('brand'),
        'brand-foreground': token('brand-foreground'),
        link: token('link'),
        route: token('route'),
      },
      fontFamily: {
        sans: ['var(--font-figtree)', 'sans-serif'],
      },
      boxShadow: {
        float: '0 1px 2px rgb(8 22 32 / 0.06), 0 8px 28px rgb(8 22 32 / 0.09)',
      },
      // Quick to start, then settles.
      transitionTimingFunction: { DEFAULT: 'cubic-bezier(0.25, 1, 0.5, 1)' },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(14px)' },
        },
      },
      animation: {
        rise: 'rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards',
      },
    },
  },
  plugins: [animate],
};
export default config;
