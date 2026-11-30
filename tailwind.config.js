/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F2',
        cream: '#F1EAE0',
        burgundy: { DEFAULT: '#773F4B', dark: '#5E303A', light: '#8E5260' },
        rose: { DEFAULT: '#C89A9E', soft: '#EBD5D6' },
        ink: '#302B2B',
        muted: '#827773',
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Noto Serif Devanagari"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(48,43,43,0.04), 0 8px 28px -12px rgba(119,63,75,0.18)',
        lift: '0 2px 4px rgba(48,43,43,0.05), 0 18px 40px -16px rgba(119,63,75,0.28)',
      },
      borderRadius: { arch: '999px 999px 24px 24px' },
    },
  },
  plugins: [],
};
