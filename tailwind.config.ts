import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-white': '#FFFFFF',
        'brand-black': '#000000',
        'brand-ink': '#0E0E0E',
        'brand-muted': '#6B6B6B',
        'brand-orange': '#FF5B1F',
        'brand-orange-hover': '#FF4A08',
        'brand-gray-bg': '#F4F4F4',
        'brand-gray-line': '#E5E5E5',
        // Portal palette (dark glassmorphic)
        'portal-bg': '#0a0a0a',
        'portal-elevated': '#111111',
        'portal-accent': '#FF5B1F',
        'portal-line': 'rgba(255,255,255,0.08)',
        'portal-line-strong': 'rgba(255,255,255,0.16)',
      },
      fontFamily: {
        display: ['var(--font-clash)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-satoshi)', 'system-ui', 'sans-serif'],
        // Portal fonts
        'portal-display': ['var(--font-bricolage)', 'system-ui', 'sans-serif'],
        'portal-sans': ['var(--font-geist)', 'system-ui', 'sans-serif'],
        'portal-mono': ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        hero: ['clamp(3.5rem, 11vw, 10.5rem)', { lineHeight: '0.9', letterSpacing: '-0.03em' }],
        display: ['clamp(2.5rem, 7vw, 7rem)', { lineHeight: '0.95', letterSpacing: '-0.025em' }],
        'display-sm': ['clamp(2rem, 5vw, 4.5rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
