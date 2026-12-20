/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#1a120c',
        panel: '#2a1d14',
        ochre: '#9c5c21',
        'ochre-light': '#c98a45',
        cream: '#fff6dc',
        muted: '#c9b89a',
        line: '#3a2a1c',
        footer: '#24170f',
        mark: '#3d2412',
        'input-border': '#4a3322'
      }
    }
  },
  plugins: []
}
