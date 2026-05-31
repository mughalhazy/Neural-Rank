/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // ── Brand ──────────────────────────────────────────────────────────────
      colors: {
        primary: {
          DEFAULT: '#3d5198',
          50:  '#eef0f9',
          100: '#d5d9f0',
          200: '#aab3e1',
          300: '#7f8dd2',
          400: '#5467c3',
          500: '#3d5198',
          600: '#314079',
          700: '#25305b',
          800: '#18203c',
          900: '#0c101e',
        },
        accent: { DEFAULT: '#25AFE0', light: '#d0f0fb' },

        // ── Surface hierarchy ─────────────────────────────────────────────
        surface: {
          0: '#f8f9fc',
          1: '#ffffff',
          2: '#f1f5f9',
          3: '#e2e8f0',
        },

        // ── Text hierarchy ────────────────────────────────────────────────
        'text-1': '#0f172a',
        'text-2': '#475569',
        'text-3': '#94a3b8',

        // ── Semantic chart palette ────────────────────────────────────────
        chart: {
          primary: '#3d5198',
          accent:  '#25AFE0',
          success: '#00E396',
          warning: '#FFBE40',
          danger:  '#EE6666',
          purple:  '#666CFF',
          muted:   '#94A3B8',
        },

        // ── Module / integration status ───────────────────────────────────
        status: {
          strong:    '#00E396',
          moderate:  '#FFBE40',
          weak:      '#EE6666',
          locked:    '#94A3B8',
          connected: '#00E396',
          error:     '#EE6666',
        },

        // ── shadcn/ui slot aliases (space-sep RGB for hsl() compat) ───────
        background:  'rgb(var(--bg) / <alpha-value>)',
        foreground:  'rgb(var(--fg) / <alpha-value>)',
        border:      'rgb(var(--border-rgb) / <alpha-value>)',
        ring:        'rgb(var(--ring-rgb) / <alpha-value>)',
        muted: {
          DEFAULT:    'rgb(var(--muted-rgb) / <alpha-value>)',
          foreground: 'rgb(var(--muted-fg) / <alpha-value>)',
        },
        card: {
          DEFAULT:    'rgb(var(--card-rgb) / <alpha-value>)',
          foreground: 'rgb(var(--card-fg) / <alpha-value>)',
        },
        popover: {
          DEFAULT:    'rgb(var(--popover-rgb) / <alpha-value>)',
          foreground: 'rgb(var(--popover-fg) / <alpha-value>)',
        },
        destructive: {
          DEFAULT:    '#EE6666',
          foreground: '#ffffff',
        },
        input: 'rgb(var(--input-rgb) / <alpha-value>)',
      },

      // ── Typography ──────────────────────────────────────────────────────
      fontFamily: {
        sans:    ['Work Sans', 'sans-serif'],
        heading: ['Raleway', 'sans-serif'],
      },
      fontSize: {
        'nr-xs':  ['11px', { lineHeight: '16px', letterSpacing: '0.02em' }],
        'nr-sm':  ['13px', { lineHeight: '18px' }],
        'nr-md':  ['14px', { lineHeight: '20px' }],
        'nr-lg':  ['15px', { lineHeight: '22px' }],
        'nr-xl':  ['18px', { lineHeight: '26px' }],
        'nr-2xl': ['22px', { lineHeight: '30px' }],
        'nr-3xl': ['28px', { lineHeight: '36px' }],
      },
      fontWeight: {
        normal:    '400',
        medium:    '500',
        semibold:  '600',
        bold:      '700',
        extrabold: '800',
      },

      // ── Spacing — compact density (default) ────────────────────────────
      spacing: {
        'nr-1': '4px',
        'nr-2': '8px',
        'nr-3': '12px',
        'nr-4': '16px',
        'nr-5': '24px',
        // Sidebar rhythm
        'sidebar':           '260px',
        'sidebar-collapsed': '68px',
        'sidebar-item':      '42px',
      },

      // ── Border radius ───────────────────────────────────────────────────
      borderRadius: {
        'nr-sm': '6px',
        'nr':    '10px',
        'nr-lg': '14px',
        lg:      'var(--radius)',
        md:      'calc(var(--radius) - 2px)',
        sm:      'calc(var(--radius) - 4px)',
      },

      // ── Box shadow ──────────────────────────────────────────────────────
      boxShadow: {
        'nr-sm': '0 1px 3px 0 rgb(0 0 0 / 0.06)',
        'nr':    '0 2px 8px 0 rgb(0 0 0 / 0.08)',
        'nr-lg': '0 4px 16px 0 rgb(0 0 0 / 0.10)',
        none:    'none',
      },

      // ── Animation ───────────────────────────────────────────────────────
      keyframes: {
        'fade-in': { from: { opacity: 0, transform: 'translateY(4px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        'slide-in': { from: { opacity: 0, transform: 'translateX(-8px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
        shimmer: { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
      },
      animation: {
        'fade-in':  'fade-in 0.2s ease-out',
        'slide-in': 'slide-in 0.2s ease-out',
        shimmer:    'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
};
