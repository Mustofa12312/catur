/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        arena: {
          bg: '#0a0d14',
          card: '#121722',
          surface: '#181f2f',
          border: '#232d42',
          primary: '#3b82f6',
          primaryHover: '#2563eb',
          accent: '#10b981',
          danger: '#ef4444',
          warning: '#f59e0b',
          muted: '#8b9bb4',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      }
    },
  },
  plugins: [],
}
