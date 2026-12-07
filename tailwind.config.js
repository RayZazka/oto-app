/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./www/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        linen: '#FAF8F5',
        sand: '#F2EDE4',
        sandDark: '#E6DFD5',
        espresso: '#1C1917',
        stoneMuted: '#78716C',
        cognac: '#854D27',
        cognacLight: '#A16236',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 8px 30px -6px rgba(28, 25, 23, 0.06)',
        pill: '0 4px 14px rgba(28, 25, 23, 0.08)',
        card: '0 2px 12px rgba(28, 25, 23, 0.04)',
      },
    },
  },
  plugins: [],
};
