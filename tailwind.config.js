/** @type {import('tailwindcss').Config} */
// Colours follow the TEDAC Official Brand Colour Specification:
// Corporate Navy Blue #003B8E and Engineering Blue #0A3D91 lead; Golden Yellow #F5C518 and Bright Yellow #FFC72C are selective accents;
// Slate Grey #6B7280 supports; Off White #F5F7FA gives space. Deeper navy tints (900/950) are darker shades of the same blue for dark sections.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#003B8E', 950: '#001634', 900: '#00235A', 800: '#0A3D91', 700: '#1B54B0' },
        gold: { DEFAULT: '#F5C518', light: '#FFC72C', deep: '#8A6A00' },
        slate: { 500: '#6B7280' },
        sheet: '#F5F7FA',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
