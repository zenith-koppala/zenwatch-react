/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1220',
        ink2: '#121B2E',
        ink3: '#1B2740',
        paper: '#EDEAE2',
        muted: '#8891A3',
        ember: '#E8A33D',
        moss: '#4C8C74',
        plum: '#6B4C7A',
        rust: '#B5502A',
        teal: '#2E6E73',
        gold: '#C9A34E',
        slate2: '#4A5568',
        wine: '#7A3B4E',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Manrope', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      keyframes: {
        breathe: {
          '0%,100%': { transform: 'scale(1)', opacity: '0.28' },
          '50%': { transform: 'scale(1.12)', opacity: '0.42' },
        },
      },
      animation: {
        breathe: 'breathe 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

