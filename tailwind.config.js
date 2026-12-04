/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Dancing Script"', 'cursive'],
        hand: ['Caveat', 'cursive'],
        body: ['Quicksand', 'system-ui', 'sans-serif'],
      },
      colors: {
        night: '#0b0a24',
        plum: '#3d1f4e',
        cream: '#fff6ec',
        blush: '#f7b8d4',
        lavender: '#c9b3ff',
        gold: '#ffd98a',
      },
    },
  },
  plugins: [],
};
