/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        '3xl': '1920px',
      },
      colors: {
        kore: {
          primary: '#1B4D5C',
          accent: '#E8913A',
          cream: '#F5F0EB',
          charcoal: '#1E1E1E',
          sage: '#6B8F71',
          gray: '#6B7280',
          'gray-light': '#9CA3AF',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"General Sans"', 'system-ui', 'sans-serif'],
      },
      minHeight: { touch: '44px' },
      minWidth: { touch: '44px' },
    },
  },
  plugins: [],
}
