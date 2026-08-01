/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        ink: '#050816',
        panel: '#0c1022',
        frost: 'rgba(255,255,255,0.08)',
        mint: '#63e6be',
        sky: '#7dd3fc',
        coral: '#fb7185',
      },
      boxShadow: {
        glow: '0 0 32px rgba(99, 230, 190, 0.26)',
        card: '0 24px 80px rgba(0, 0, 0, 0.22)',
      },
    },
  },
  plugins: [],
};
