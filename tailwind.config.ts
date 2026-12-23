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
        sans: ['Accents', 'var(--font-overpass)', 'sans-serif'],
      },
      borderRadius: { md: '8px' },
      keyframes: {
        'route-in': {
          from: { transform: 'scaleY(0)' },
          to: { transform: 'scaleY(1)' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'route-in': 'route-in 0.7s cubic-bezier(0.2, 0.7, 0.2, 1)',
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [animate],
};
export default config;
