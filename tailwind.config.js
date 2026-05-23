/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#0f172a',
        slate: '#1e293b',
        ember: '#ff6f61',
        glow: '#94a3b8',
      },
      boxShadow: {
        glow: '0 20px 80px rgba(255, 111, 97, 0.14)',
      },
    },
  },
  plugins: [],
}
