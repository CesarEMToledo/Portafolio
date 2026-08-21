/**
 * Tailwind CSS configuration for the CEMT portfolio.
 *
 * The color palette below is the single source of truth for the site's
 * dark, neon-violet "gamer/anime" aesthetic. To re-theme the whole site
 * (e.g. change the accent color), edit the `brand` and `surface` scales
 * here — every component consumes them instead of hard-coded hex values.
 */

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Violet/purple accent scale used for headings, buttons, glows.
        brand: {
          50: '#f4f0ff',
          100: '#e9e0ff',
          200: '#cdb8ff',
          300: '#b28dff',
          400: '#9b6bff',
          500: '#8b4fff', // primary accent
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
        // Dark navy/violet surfaces used for backgrounds & cards.
        surface: {
          DEFAULT: '#0a0a14', // page background (dark mode)
          50: '#f7f7fb',
          100: '#eceaf5',
          200: '#12121f', // card background
          300: '#181828', // elevated card / hover
          400: '#1f1f33',
          border: 'rgba(139, 79, 255, 0.16)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Poppins', 'system-ui', 'sans-serif'],
        display: ['Poppins', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(139, 79, 255, 0.45)',
        'glow-sm': '0 0 20px -6px rgba(139, 79, 255, 0.5)',
        card: '0 8px 30px -12px rgba(0,0,0,0.5)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #a855f7 0%, #7c3aed 50%, #4c1d95 100%)',
        'radial-fade': 'radial-gradient(ellipse at top, rgba(139,79,255,0.18), transparent 60%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        'float-sm': 'float-sm 4s ease-in-out infinite',
        'neon-flicker': 'neon-flicker 4s linear infinite',
        'caret-blink': 'caret-blink 1s step-end infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-sm': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        // Mimics a neon sign with a loose connection: mostly lit, with
        // two short, uneven dips to a dim state per cycle rather than
        // one smooth pulse — see NeonLinkButton.tsx for how it's used.
        'neon-flicker': {
          '0%, 18%, 22%, 25%, 53%, 57%, 100%': { opacity: '1' },
          '20%, 24%, 55%': { opacity: '0.35' },
        },
        // Blinking text-cursor bar used by Typewriter.tsx — a plain,
        // steady on/off blink (unlike neon-flicker's irregular dips),
        // the same rhythm as a terminal/text-input caret.
        'caret-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
