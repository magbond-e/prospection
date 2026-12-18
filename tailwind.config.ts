import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--theme-bg) / <alpha-value>)',
        surface: 'rgb(var(--theme-surface) / <alpha-value>)',
        'surface-elevated': 'rgb(var(--theme-surface-elevated) / <alpha-value>)',
        fg: 'rgb(var(--theme-fg) / <alpha-value>)',
        muted: 'rgb(var(--theme-muted) / <alpha-value>)',
        accent: 'rgb(var(--theme-accent) / <alpha-value>)',
        'on-accent': 'rgb(var(--theme-on-accent) / <alpha-value>)',
        border: 'rgb(var(--theme-border) / <alpha-value>)',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;

