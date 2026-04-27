/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream:   '#FDF6EC',
        parchment: '#FFF4DE',
        warm:    '#F5E6CC',
        amber:   '#C17A3B',
        'amber-light': '#E8A87C',
        'amber-dark':  '#8B5523',
        sage:    '#8BAD7C',
        'sage-dark':   '#5C7A4E',
        bark:    '#4A3728',
        'bark-light':  '#7A5C47',
        blush:   '#E8C9A0',
      },
      fontFamily: {
        serif: ['"Palatino Linotype"', 'Palatino', 'Georgia', 'serif'],
        sans:  ['"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
    },
  },
  plugins: [],
}
