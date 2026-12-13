/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,css}'],
  theme: {
    extend: {
      colors: {
        bg: '#050d14',
        bg2: '#081420',
        bg3: '#0b1e30',
        card: '#0e2238',
        accent: '#00ffd9',
        accent2: '#ff6b35',
        accent3: '#7b61ff',
        muted: '#7a9aac',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
