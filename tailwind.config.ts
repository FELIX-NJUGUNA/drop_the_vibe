import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // ── DTV Core Palette (pulled from the logo) ──────────────
        canvas:   '#F8F5FF',   // near-white with a whisper of purple
        surface:  '#FFFFFF',   // pure white cards
        elevated: '#F0EBFF',   // soft purple-tinted panels
        line:     '#E2D9F3',   // dividers
        muted:    '#A094BA',   // disabled / placeholder
        body:     '#4B3D6E',   // secondary text (dark purple)
        ink:      '#1A0533',   // primary text

        // ── Brand Accents ────────────────────────────────────────
        vibe:     '#7B3FBF',   // core purple
        'vibe-light': '#A06CD5',
        'vibe-dark':  '#561B9A',

        bloom:    '#E91E8C',   // hot pink / magenta
        'bloom-light': '#FF5BB0',
        'bloom-dark':  '#B5006B',

        wave:     '#00BCD4',   // teal / cyan
        'wave-light': '#4DD9EC',
        'wave-dark':  '#0087A0',

        coral:    '#FF6B6B',   // warm coral / orange-red
        'coral-light': '#FF9494',
        'coral-dark':  '#D94545',

        spark:    '#FFD600',   // electric yellow accent
      },

      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],   // Syne — geometric, punchy
        body:    ['var(--font-body)',    'sans-serif'],   // Nunito — friendly, rounded
        mono:    ['var(--font-mono)',    'monospace'],
      },

      fontSize: {
        '10xl': ['10rem',  { lineHeight: '0.88', letterSpacing: '-0.04em' }],
        '9xl':  ['8rem',   { lineHeight: '0.9',  letterSpacing: '-0.03em' }],
      },

      borderRadius: {
        'pill': '999px',
        '2xl':  '1rem',
        '3xl':  '1.5rem',
      },

      boxShadow: {
        'glow-vibe':  '0 0 32px rgba(123,63,191,0.18)',
        'glow-bloom': '0 0 32px rgba(233,30,140,0.18)',
        'glow-wave':  '0 0 32px rgba(0,188,212,0.18)',
        'card':       '0 2px 24px rgba(26,5,51,0.07)',
        'card-hover': '0 8px 40px rgba(26,5,51,0.13)',
      },

      backgroundImage: {
        // Vibrant mesh gradient — the logo's psychedelic palette
        'dtv-mesh': `
          radial-gradient(ellipse at 15% 20%,  rgba(123,63,191,0.22) 0%, transparent 55%),
          radial-gradient(ellipse at 85% 10%,  rgba(233,30,140,0.18) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 80%,  rgba(0,188,212,0.20)  0%, transparent 55%),
          radial-gradient(ellipse at 20% 85%,  rgba(255,107,107,0.18) 0%, transparent 50%),
          radial-gradient(ellipse at 50% 50%,  rgba(255,214,0,0.10)  0%, transparent 60%)
        `,
        'dtv-card':  'linear-gradient(135deg, rgba(123,63,191,0.06) 0%, rgba(0,188,212,0.06) 100%)',
        'vibe-grad': 'linear-gradient(135deg, #7B3FBF 0%, #E91E8C 100%)',
        'wave-grad': 'linear-gradient(135deg, #00BCD4 0%, #7B3FBF 100%)',
        'bloom-grad':'linear-gradient(135deg, #E91E8C 0%, #FF6B6B 100%)',
      },

      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'expo-out':'cubic-bezier(0.16, 1, 0.3, 1)',
      },

      animation: {
        'marquee':     'marquee 28s linear infinite',
        'float':       'float 4s ease-in-out infinite',
        'pulse-slow':  'pulse 3s ease-in-out infinite',
        'spin-slow':   'spin 12s linear infinite',
        'fade-up':     'fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both',
        'pop-in':      'popIn 0.5s cubic-bezier(0.34,1.56,0.64,1) both',
      },

      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-10px)' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        popIn: {
          '0%':   { opacity: '0', transform: 'scale(0.85)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;