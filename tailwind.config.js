/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#2563eb',
          dark: '#3b82f6',
        },
        secondary: {
          light: '#64748b',
          dark: '#94a3b8',
        },
        accent: {
          light: '#8b5cf6',
          dark: '#a78bfa',
        },
        background: {
          light: 'rgba(255, 255, 255, 0.8)',
          dark: 'rgba(15, 23, 42, 0.8)',
        },
        text: {
          light: '#1e293b',
          dark: '#f1f5f9',
        },
        glass: {
          bg: 'rgba(255, 255, 255, 0.25)',
          border: 'rgba(255, 255, 255, 0.18)',
          shadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}